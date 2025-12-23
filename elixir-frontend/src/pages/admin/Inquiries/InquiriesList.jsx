import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaSearch, FaFilter, FaDownload, FaEye, FaEdit } from 'react-icons/fa'
import { useInquiries, useExportInquiries } from '../../../hooks/useInquiry'
import Button from '../../../components/common/Button'

const InquiriesList = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    brand: '',
    course: '',
    page: 1,
    limit: 20
  })

  const { data: inquiriesData, isLoading, error } = useInquiries(filters)
  const exportInquiries = useExportInquiries()

  useEffect(() => {
    document.title = 'Inquiries Management - Admin'
  }, [])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1 // Reset to first page when filtering
    }))
  }

  const handleExport = () => {
    exportInquiries.mutate()
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      new: 'bg-blue-100 text-blue-800',
      contacted: 'bg-yellow-100 text-yellow-800',
      interested: 'bg-green-100 text-green-800',
      enrolled: 'bg-purple-100 text-purple-800',
      not_interested: 'bg-red-100 text-red-800',
      invalid: 'bg-gray-100 text-gray-800'
    }

    return (
      <span className={`px-3 py-2 text-sm font-medium rounded-full ${statusConfig[status] || statusConfig.new}`}>
        {status.replace('_', ' ').toUpperCase()}
      </span>
    )
  }

  const getBrandBadge = (brand) => {
    return (
      <span className={`px-3 py-2 text-sm font-medium rounded-full ${
        brand === 'institute' 
          ? 'bg-primary-100 text-primary-800' 
          : 'bg-secondary-100 text-secondary-800'
      }`}>
        {brand.toUpperCase()}
      </span>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Error Loading Inquiries</h2>
          <p className="text-gray-600 text-lg">{error.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <Link
                to="/admin"
                className="flex items-center text-lg text-gray-600 hover:text-primary-600 transition-colors"
              >
                <FaArrowLeft className="mr-2" />
                Back to Dashboard
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-4xl font-bold text-gray-900">Inquiries Management</h1>
            </div>
            <Button
              onClick={handleExport}
              loading={exportInquiries.isPending}
              variant="outline"
              className="inline-flex items-center text-lg"
            >
              <FaDownload className="mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="Search by name, phone, email..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="input pl-12 text-lg"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="input text-lg"
            >
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="interested">Interested</option>
              <option value="enrolled">Enrolled</option>
              <option value="not_interested">Not Interested</option>
              <option value="invalid">Invalid</option>
            </select>

            {/* Brand Filter */}
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
              className="input text-lg"
            >
              <option value="">All Brands</option>
              <option value="institute">Institute</option>
              <option value="school">School</option>
            </select>

            {/* Course Filter */}
            <select
              value={filters.course}
              onChange={(e) => handleFilterChange('course', e.target.value)}
              className="input text-lg"
            >
              <option value="">All Courses</option>
              <option value="jee">JEE</option>
              <option value="neet">NEET</option>
              <option value="foundation">Foundation</option>
              <option value="cbse">CBSE</option>
              <option value="ib">IB</option>
              <option value="igcse">IGCSE</option>
            </select>

            {/* Clear Filters */}
            <Button
              onClick={() => setFilters({
                search: '',
                status: '',
                brand: '',
                course: '',
                page: 1,
                limit: 20
              })}
              variant="ghost"
              className="inline-flex items-center text-lg"
            >
              <FaFilter className="mr-2" />
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Inquiries Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="spinner mx-auto mb-4"></div>
              <p className="text-gray-600 text-lg">Loading inquiries...</p>
            </div>
          ) : inquiriesData?.data?.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-600 text-lg">No inquiries found matching your criteria.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Student Details
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Course & Brand
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {inquiriesData?.data?.map((inquiry) => (
                      <tr key={inquiry._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-lg font-medium text-gray-900">{inquiry.name}</div>
                            <div className="text-base text-gray-500">{inquiry.phone}</div>
                            {inquiry.email && (
                              <div className="text-base text-gray-500">{inquiry.email}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <div className="text-lg font-medium text-gray-900">
                              {inquiry.course.toUpperCase()}
                            </div>
                            {getBrandBadge(inquiry.brand)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(inquiry.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                          {new Date(inquiry.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-base font-medium">
                          <div className="flex space-x-2">
                            <button className="text-primary-600 hover:text-primary-900 text-lg">
                              <FaEye />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900 text-lg">
                              <FaEdit />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {inquiriesData?.totalPages > 1 && (
                <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <Button
                      onClick={() => handleFilterChange('page', Math.max(1, filters.page - 1))}
                      disabled={filters.page === 1}
                      variant="outline"
                      className="text-lg"
                    >
                      Previous
                    </Button>
                    <Button
                      onClick={() => handleFilterChange('page', Math.min(inquiriesData.totalPages, filters.page + 1))}
                      disabled={filters.page === inquiriesData.totalPages}
                      variant="outline"
                      className="text-lg"
                    >
                      Next
                    </Button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-base text-gray-700">
                        Showing{' '}
                        <span className="font-medium">
                          {(filters.page - 1) * filters.limit + 1}
                        </span>{' '}
                        to{' '}
                        <span className="font-medium">
                          {Math.min(filters.page * filters.limit, inquiriesData.totalCount)}
                        </span>{' '}
                        of{' '}
                        <span className="font-medium">{inquiriesData.totalCount}</span>{' '}
                        results
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <Button
                          onClick={() => handleFilterChange('page', Math.max(1, filters.page - 1))}
                          disabled={filters.page === 1}
                          variant="outline"
                          className="rounded-r-none text-lg"
                        >
                          Previous
                        </Button>
                        <Button
                          onClick={() => handleFilterChange('page', Math.min(inquiriesData.totalPages, filters.page + 1))}
                          disabled={filters.page === inquiriesData.totalPages}
                          variant="outline"
                          className="rounded-l-none text-lg"
                        >
                          Next
                        </Button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default InquiriesList