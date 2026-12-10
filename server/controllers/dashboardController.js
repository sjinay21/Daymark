import * as dashboardService from "../services/dashboardService.js";

async function getDashboardStats(req, res) {
  try {
    const stats = await dashboardService.getStats(req.user.id);
    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

export { getDashboardStats };
