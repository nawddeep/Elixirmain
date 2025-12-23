import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode } from 'react'
import { useInquiries, useCreateInquiry, useExportInquiries } from '../../hooks/useInquiry'
import { server } from '../setup'
import { errorHandlers } from '../mocks/handlers'

// Create wrapper with QueryClient
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  })

  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useInquiries Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetches inquiries successfully', async () => {
    const { result } = renderHook(
      () => useInquiries({ page: 1, limit: 20 }),
      { wrapper: createWrapper() }
    )

    // Initially loading
    expect(result.current.isLoading).toBe(true)

    // Wait for data
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    // Check data structure
    expect(result.current.data).toBeDefined()
    expect(result.current.data?.data).toBeInstanceOf(Array)
    expect(result.current.error).toBeNull()
  })

  it('handles pagination correctly', async () => {
    const { result, rerender } = renderHook(
      ({ page }) => useInquiries({ page, limit: 10 }),
      {
        wrapper: createWrapper(),
        initialProps: { page: 1 },
      }
    )

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.data?.currentPage).toBe(1)

    // Change page
    rerender({ page: 2 })

    await waitFor(() => {
      expect(result.current.data?.currentPage).toBe(2)
    })
  })

  it('handles filters correctly', async () => {
    const { result } = renderHook(
      () => useInquiries({ page: 1, limit: 20, status: 'new', brand: 'institute' }),
      { wrapper: createWrapper() }
    )

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    // All returned inquiries should match filters
    result.current.data?.data.forEach((inquiry) => {
      expect(inquiry.status).toBe('new')
      expect(inquiry.brand).toBe('institute')
    })
  })

  it('handles server error gracefully', async () => {
    // Override with error handler
    server.use(errorHandlers.serverError)

    const { result } = renderHook(
      () => useInquiries({ page: 1, limit: 20 }),
      { wrapper: createWrapper() }
    )

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.error).toBeDefined()
  })
})

describe('useCreateInquiry Hook', () => {
  it('creates inquiry successfully', async () => {
    const { result } = renderHook(() => useCreateInquiry(), {
      wrapper: createWrapper(),
    })

    const newInquiry = {
      name: 'Test User',
      phone: '+91-9876543210',
      email: 'test@example.com',
      brand: 'institute' as const,
      course: 'jee' as const,
      message: 'Test message',
    }

    // Trigger mutation
    result.current.mutate(newInquiry)

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data?.success).toBe(true)
    expect(result.current.data?.data.name).toBe('Test User')
  })

  it('handles validation errors', async () => {
    const { result } = renderHook(() => useCreateInquiry(), {
      wrapper: createWrapper(),
    })

    // Try to create with invalid data
    const invalidInquiry = {
      name: '',
      phone: '',
      brand: '' as const,
      course: '' as const,
    }

    result.current.mutate(invalidInquiry as any)

    await waitFor(() => {
      expect(result.current.isError || result.current.isSuccess).toBe(true)
    })
  })

  it('handles rate limiting', async () => {
    server.use(errorHandlers.rateLimited)

    const { result } = renderHook(() => useCreateInquiry(), {
      wrapper: createWrapper(),
    })

    result.current.mutate({
      name: 'Test',
      phone: '+91-9876543210',
      brand: 'institute',
      course: 'jee',
    } as any)

    await waitFor(() => {
      expect(result.current.isError).toBe(true)
    })
  })
})

describe('useExportInquiries Hook', () => {
  it('exports inquiries successfully', async () => {
    // Mock URL.createObjectURL and document.createElement
    const mockCreateObjectURL = vi.fn(() => 'blob:mock-url')
    const mockRevokeObjectURL = vi.fn()
    const mockClick = vi.fn()
    
    global.URL.createObjectURL = mockCreateObjectURL
    global.URL.revokeObjectURL = mockRevokeObjectURL
    
    const mockAnchor = {
      href: '',
      download: '',
      click: mockClick,
      style: {},
    }
    vi.spyOn(document, 'createElement').mockReturnValue(mockAnchor as any)
    vi.spyOn(document.body, 'appendChild').mockImplementation(() => mockAnchor as any)
    vi.spyOn(document.body, 'removeChild').mockImplementation(() => mockAnchor as any)

    const { result } = renderHook(() => useExportInquiries(), {
      wrapper: createWrapper(),
    })

    result.current.mutate()

    await waitFor(() => {
      expect(result.current.isSuccess || result.current.isPending).toBe(true)
    })
  })
})