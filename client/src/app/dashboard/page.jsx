"use client";
import { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import ErrorOutlinedIcon from "@mui/icons-material/ErrorOutlined";
import CloseIcon from "@mui/icons-material/Close";
import DashboardNavbar from "@/components/layout/DashboardNavbar";
import Footer from "@/components/layout/Footer";
import StatsCards from "@/components/dashboard/StatsCards";
import TaskFilters from "@/components/tasks/TaskFilters";
import TaskList from "@/components/tasks/TaskList";
import TaskModal from "@/components/tasks/TaskModal";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Button from "@/components/ui/Button";
import { showDeleteToast, showErrorToast, showSuccessToast, TOAST_MESSAGES} from "@/components/ui/Toast";
import { ROUTES, useAppNavigation } from "@/hooks/useNavigation";
import { useTaskFilters } from "@/hooks/useTaskFilters";
import { getCurrentUser, logoutUser } from "@/services/authService";
import { getTasks, createTask, updateTask, deleteTask, getDashboardStats} from "@/services/taskService";

export default function DashboardPage() {
  const { goToLogin } = useAppNavigation();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({total: 0,pending: 0,inProgress: 0,completed: 0});
  const {searchQuery,setSearchQuery,debouncedSearch,statusFilter,setStatusFilter,priorityFilter,setPriorityFilter,hasActiveFilters,resetFilters} = useTaskFilters();
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [submittingTask, setSubmittingTask] = useState(false);
  const [deletingTask, setDeletingTask] = useState(false);
  const [pageError, setPageError] = useState("");
  const [modalError, setModalError] = useState("");

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Fetch task counts for the summary cards
  async function fetchStats() {
    try {
      const response = await getDashboardStats();
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setPageError(result.message || "Unable to load dashboard statistics.");
        return;
      }
      if (result.stats) {
        setStats(result.stats);
      }
    } catch (error) {
      setPageError("Unable to load dashboard statistics.");
    }
  }

  // Fetch tasks from backend using active search and filters
  async function fetchTasks() {
    setLoadingTasks(true);
    try {
      const response = await getTasks({
        search: debouncedSearch,
        status: statusFilter,
        priority: priorityFilter,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setPageError(result.message || "Unable to load tasks.");
        return;
      }
      setTasks(Array.isArray(result.tasks) ? result.tasks : []);
    } catch (error) {
      setPageError("Unable to load tasks. Please check your connection.");
    } finally {
      setLoadingTasks(false);
    }
  }

  // Restore logged-in user session on initial load
  useEffect(() => {
    async function loadUserSession() {
      try {
        const response = await getCurrentUser();
        const result = await response.json().catch(() => ({}));

        if (!response.ok || !result.user) {
          goToLogin();
          return;
        }

        setUser(result.user);
        setCheckingAuth(false);
        await fetchStats();
      } catch (error) {
        goToLogin();
      }
    }

    loadUserSession();
  }, []);

  // Re-fetch tasks whenever user loads or search/filters change
  useEffect(() => {
    if (!user) return;
    fetchTasks();
  }, [user, debouncedSearch, statusFilter, priorityFilter]);

  function openCreateModal() {
    setEditingTask(null);
    setModalError("");
    setPageError("");
    setIsTaskModalOpen(true);
  }

  function openEditModal(task) {
    setEditingTask(task);
    setModalError("");
    setPageError("");
    setIsTaskModalOpen(true);
  }

  function closeTaskModal() {
    if (submittingTask) return;
    setIsTaskModalOpen(false);
    setEditingTask(null);
    setModalError("");
  }

  // Create a new task or update an existing task, then sync list and stats
  async function handleSaveTask(formData) {
    setSubmittingTask(true);
    setModalError("");
    setPageError("");

    try {
      const response = editingTask
        ? await updateTask(editingTask.id, formData)
        : await createTask(formData);

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMessage = result.message || "Unable to save task.";
        setModalError(errorMessage);
        showErrorToast(errorMessage);
        return;
      }

      showSuccessToast(
        result.message ||
          (editingTask
            ? TOAST_MESSAGES.TASK_UPDATED
            : TOAST_MESSAGES.TASK_CREATED)
      );
      setIsTaskModalOpen(false);
      setEditingTask(null);
      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (error) {
      const errorMessage = "Unable to save task. Please try again.";
      setModalError(errorMessage);
      showErrorToast(errorMessage);
    } finally {
      setSubmittingTask(false);
    }
  }

  // Delete the selected task, then sync list and stats
  async function handleDeleteTask() {
    if (!taskToDelete) return;
    setDeletingTask(true);
    setPageError("");

    try {
      const response = await deleteTask(taskToDelete.id);
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMessage = result.message || TOAST_MESSAGES.TASK_DELETE_ERROR;
        setPageError(errorMessage);
        showErrorToast(errorMessage);
        setTaskToDelete(null);
        return;
      }

      setTaskToDelete(null);
      showDeleteToast(result.message || TOAST_MESSAGES.TASK_DELETED);
      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (error) {
      const errorMessage = TOAST_MESSAGES.TASK_DELETE_ERROR;
      setPageError(errorMessage);
      showErrorToast(errorMessage);
      setTaskToDelete(null);
    } finally {
      setDeletingTask(false);
    }
  }

  async function handleLogout() {
    try {
      await logoutUser();
      showSuccessToast(TOAST_MESSAGES.LOGOUT_SUCCESS);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      goToLogin();
    }
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <Loader message="Loading your dashboard..." />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-gray-50">
      <div>
        <DashboardNavbar
          user={user}
          activeRoute={ROUTES.DASHBOARD}
          onLogout={handleLogout}
        />

        <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#03045E] sm:text-2xl">
                Task Dashboard
              </h1>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Manage daily tasks, track priorities, and monitor progress.
              </p>
            </div>

            <Button variant="solid" onClick={openCreateModal}>
              <AddIcon fontSize="small" />
              <span>New Task</span>
            </Button>
          </div>

          {pageError && (
            <div
              className="flex items-center justify-between gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              <div className="flex items-center gap-2">
                <ErrorOutlinedIcon fontSize="small" />
                <span>{pageError}</span>
              </div>
              <Button
                variant="icon"
                onClick={() => setPageError("")}
                ariaLabel="Dismiss error"
              >
                <CloseIcon fontSize="small" />
              </Button>
            </div>
          )}

          <StatsCards stats={stats} />

          <section aria-label="Task management" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#03045E] sm:text-lg">
                  Task Overview
                </h2>
                <p className="text-xs text-gray-600">
                  Showing {tasks.length} of {stats.total} tasks
                </p>
              </div>
            </div>

            <TaskFilters
              searchQuery={searchQuery}
              statusFilter={statusFilter}
              priorityFilter={priorityFilter}
              onSearchChange={setSearchQuery}
              onStatusChange={setStatusFilter}
              onPriorityChange={setPriorityFilter}
              onReset={resetFilters}
            />

            {loadingTasks ? (
              <Loader variant="skeleton" message="Loading your tasks..." />
            ) : tasks.length === 0 ? (
              hasActiveFilters ? (
                <EmptyState
                  title="No matching tasks found"
                  description="Try adjusting your title search or clearing the active status and priority filters."
                  actionLabel="Reset Filters"
                  onAction={resetFilters}
                />
              ) : (
                <EmptyState
                  title="No tasks created yet"
                  description="Add your first daily task with a priority, due date, and status to get started."
                  actionLabel="Create First Task"
                  onAction={openCreateModal}
                />
              )
            ) : (
              <TaskList
                tasks={tasks}
                onEdit={openEditModal}
                onDelete={(task) => setTaskToDelete(task)}
              />
            )}
          </section>
        </main>
      </div>

      <Footer />

      {isTaskModalOpen && (
        <TaskModal
          key={editingTask?.id || "create"}
          isOpen={isTaskModalOpen}
          initialTask={editingTask}
          loading={submittingTask}
          message={modalError}
          onClose={closeTaskModal}
          onSubmit={handleSaveTask}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={taskToDelete ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.` : ""}
        confirmLabel="Delete Task"
        loading={deletingTask}
        onConfirm={handleDeleteTask}
        onCancel={() => {
          if (!deletingTask) setTaskToDelete(null);
        }}
      />
    </div>
  );
}
