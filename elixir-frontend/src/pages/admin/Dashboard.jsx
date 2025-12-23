import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaUsers, FaGraduationCap, FaSchool, FaChartLine, FaEye, FaSignOutAlt } from 'react-icons/fa'
import useAuthStore from '../../store/authStore'

const Dashboard = () => {
  const { user, logout } = useAuthStore()
  const [stats, setStats] = useState({
    totalInquiries: 0,
    instituteInquiries: 0,
    schoolInquiries: 0,
    todayInquiries: 0
  })

  useEffect(() => {
    document.title = 'Admin Dashboard - Elixir Education'
    
    // Mock data - replace with actual API call
    setStats({
      totalInquiries: 1247,
      instituteInquiries: 823,
      schoolInquiries: 424,
      todayInquiries: 12
    })
  }, [])

  const handleLogout = () => {
    logout()
  }

  const statCards = [
    {
      title: 'Total Inquiries',
      value: stats.totalInquiries,
      icon: FaUsers,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Institute Inquiries',
      value: stats.instituteInquiries,
      icon: FaGraduationCap,
      color: 'bg-primary-500',
      change: '+8%'
    },
    {
      title: 'School Inquiries',
      value: stats.schoolInquiries,
      icon: FaSchool,
      color: 'bg-secondary-500',
      change: '+15%'
    },
    {
      title: 'Today\'s Inquiries',
      value: stats.todayInquiries,
      icon: FaChartLine,
      color: 'bg-green-500',
      change: '+3'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 text-lg">Welcome back, {user?.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="btn btn-ghost text-red-600 hover:bg-red-50"
            >
              <FaSignOutAlt className="mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-medium text-gray-600">{stat.title}</p>
                  <p className="text-4xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
                  <p className="text-base text-green-600 font-medium">{stat.change} from last month</p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link
            to="/admin/inquiries"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Manage Inquiries</h3>
                <p className="text-gray-600 text-lg">View and manage all student inquiries</p>
              </div>
              <FaEye className="h-6 w-6 text-gray-400 group-hover:text-primary-600" />
            </div>
          </Link>

          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow group cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Course Management</h3>
                <p className="text-gray-600">Add and edit course information</p>
              </div>
              <FaGraduationCap className="h-6 w-6 text-gray-400 group-hover:text-primary-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow group cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics</h3>
                <p className="text-gray-600">View detailed reports and insights</p>
              </div>
              <FaChartLine className="h-6 w-6 text-gray-400 group-hover:text-primary-600" />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">New inquiry from Rahul Sharma</p>
                  <p className="text-sm text-gray-600">JEE course inquiry - Institute</p>
                </div>
                <span className="text-sm text-gray-500">2 minutes ago</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">New inquiry from Priya Patel</p>
                  <p className="text-sm text-gray-600">CBSE admission inquiry - School</p>
                </div>
                <span className="text-sm text-gray-500">15 minutes ago</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Course updated: NEET 2024</p>
                  <p className="text-sm text-gray-600">Fee structure modified</p>
                </div>
                <span className="text-sm text-gray-500">1 hour ago</span>
              </div>
            </div>
            <div className="mt-6">
              <Link
                to="/admin/inquiries"
                className="text-primary-600 hover:text-primary-500 font-medium"
              >
                View all inquiries →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard