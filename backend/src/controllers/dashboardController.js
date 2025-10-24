const User = require('../models/User');
const Analytics = require('../models/Analytics');

const getDashboardStats = async (req, res) => {
  try {
    // Get basic stats
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'active' });
    const newUsersToday = await User.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    });
    const newUsersThisWeek = await User.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    // User role distribution
    const roleDistribution = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    // User status distribution
    const statusDistribution = await User.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Monthly user growth for the last 12 months
    const monthlyGrowth = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      date.setDate(1);
      date.setHours(0, 0, 0, 0);

      const nextMonth = new Date(date);
      nextMonth.setMonth(nextMonth.getMonth() + 1);

      const count = await User.countDocuments({
        createdAt: { $gte: date, $lt: nextMonth }
      });

      monthlyGrowth.push({
        month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
        count
      });
    }

    // Recent users (last 10)
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('name email role status createdAt');

    // Activity data (simulated - you can replace with real activity tracking)
    const activityData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      activityData.push({
        date: date.toISOString().split('T')[0],
        logins: Math.floor(Math.random() * 100) + 20,
        pageViews: Math.floor(Math.random() * 500) + 100,
        actions: Math.floor(Math.random() * 50) + 10
      });
    }

    res.json({
      overview: {
        totalUsers,
        activeUsers,
        newUsersToday,
        newUsersThisWeek,
        growthRate: newUsersThisWeek > 0 ? ((newUsersToday / newUsersThisWeek) * 100).toFixed(1) : 0
      },
      distributions: {
        roles: roleDistribution,
        status: statusDistribution
      },
      charts: {
        monthlyGrowth,
        activityData
      },
      recentUsers
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAnalytics = async (req, res) => {
  try {
    const { startDate, endDate, period = 'daily' } = req.query;

    let start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    let end = endDate ? new Date(endDate) : new Date();

    // Ensure end date is end of day
    end.setHours(23, 59, 59, 999);

    const analytics = [];
    const periodMs = period === 'daily' ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;

    let current = new Date(start);
    while (current <= end) {
      const next = new Date(current.getTime() + periodMs);

      const users = await User.countDocuments({
        createdAt: { $gte: current, $lt: next }
      });

      const activeUsers = await User.countDocuments({
        lastLogin: { $gte: current, $lt: next }
      });

      analytics.push({
        date: current.toISOString().split('T')[0],
        newUsers: users,
        activeUsers,
        // Simulated metrics - replace with real data
        sessions: Math.floor(Math.random() * 200) + 50,
        pageViews: Math.floor(Math.random() * 1000) + 200,
        revenue: Math.floor(Math.random() * 5000) + 1000
      });

      current = next;
    }

    res.json({ analytics });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getSystemHealth = async (req, res) => {
  try {
    const memoryUsage = process.memoryUsage();
    const uptime = process.uptime();

    // Database connection status
    const mongoose = require('mongoose');
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

    // Simulate some system metrics
    const metrics = {
      system: {
        uptime: Math.floor(uptime),
        memory: {
          used: Math.round(memoryUsage.heapUsed / 1024 / 1024),
          total: Math.round(memoryUsage.heapTotal / 1024 / 1024),
          external: Math.round(memoryUsage.external / 1024 / 1024)
        },
        cpu: Math.floor(Math.random() * 30) + 10, // Simulated CPU usage
      },
      database: {
        status: dbStatus,
        connections: Math.floor(Math.random() * 20) + 5,
        responseTime: Math.floor(Math.random() * 50) + 10
      },
      api: {
        requestsPerMinute: Math.floor(Math.random() * 100) + 20,
        averageResponseTime: Math.floor(Math.random() * 200) + 50,
        errorRate: (Math.random() * 2).toFixed(2)
      }
    };

    res.json(metrics);
  } catch (error) {
    console.error('System health error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getDashboardStats,
  getAnalytics,
  getSystemHealth
};
