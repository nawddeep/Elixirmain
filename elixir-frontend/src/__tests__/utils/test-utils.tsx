import React, { ReactElement, ReactNode } from 'react'
import { render, RenderOptions, RenderResult } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HelmetProvider } from 'react-helmet-async'
import userEvent from '@testing-library/user-event'

// Create a fresh QueryClient for each test
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
        staleTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  })

interface WrapperProps {
  children: ReactNode
}

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  route?: string
  queryClient?: QueryClient
}

interface CustomRenderResult extends RenderResult {
  user: ReturnType<typeof userEvent.setup>
}

// All providers wrapper
const AllProviders = ({ children }: WrapperProps) => {
  const queryClient = createTestQueryClient()

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>{children}</BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  )
}

// Custom render function with all providers
const customRender = (
  ui: ReactElement,
  options?: CustomRenderOptions
): CustomRenderResult => {
  const { route = '/', queryClient, ...renderOptions } = options || {}

  // Set initial route
  window.history.pushState({}, 'Test page', route)

  const testQueryClient = queryClient || createTestQueryClient()

  const Wrapper = ({ children }: WrapperProps) => (
    <HelmetProvider>
      <QueryClientProvider client={testQueryClient}>
        <BrowserRouter>{children}</BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  )

  const user = userEvent.setup()

  return {
    user,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  }
}

// Render with router only
const renderWithRouter = (
  ui: ReactElement,
  { route = '/' } = {}
): CustomRenderResult => {
  window.history.pushState({}, 'Test page', route)
  const user = userEvent.setup()

  return {
    user,
    ...render(ui, { wrapper: BrowserRouter }),
  }
}

// Render with query client only
const renderWithQueryClient = (
  ui: ReactElement,
  queryClient?: QueryClient
): CustomRenderResult => {
  const testQueryClient = queryClient || createTestQueryClient()
  const user = userEvent.setup()

  const Wrapper = ({ children }: WrapperProps) => (
    <QueryClientProvider client={testQueryClient}>{children}</QueryClientProvider>
  )

  return {
    user,
    ...render(ui, { wrapper: Wrapper }),
  }
}

// Wait for loading to complete
const waitForLoadingToFinish = () =>
  new Promise((resolve) => setTimeout(resolve, 0))

// Create mock function with type safety
const createMockFn = <T extends (...args: unknown[]) => unknown>() => {
  return vi.fn() as unknown as T
}

// Mock auth state
const mockAuthState = {
  authenticated: {
    user: {
      _id: '1',
      email: 'admin@elixir.com',
      role: 'admin' as const,
      name: 'Admin User',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    },
    token: 'mock-jwt-token-12345',
    isAuthenticated: true,
    isLoading: false,
  },
  unauthenticated: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
  },
  loading: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  },
}

// Mock inquiry data
const mockInquiryData = {
  valid: {
    name: 'Test User',
    phone: '+91-9876543210',
    email: 'test@example.com',
    brand: 'institute' as const,
    course: 'jee' as const,
    message: 'Test inquiry message',
    requestCallback: true,
  },
  invalid: {
    name: '',
    phone: 'invalid',
    email: 'invalid-email',
    brand: '' as const,
    course: '' as const,
  },
}

// Async utilities
const waitFor = async (callback: () => void, timeout = 1000) => {
  const startTime = Date.now()
  while (Date.now() - startTime < timeout) {
    try {
      callback()
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
  }
  callback() // Final attempt, will throw if still failing
}

// Re-export everything from testing-library
export * from '@testing-library/react'
export { userEvent }

// Export custom utilities
export {
  customRender as render,
  renderWithRouter,
  renderWithQueryClient,
  createTestQueryClient,
  waitForLoadingToFinish,
  createMockFn,
  mockAuthState,
  mockInquiryData,
  waitFor,
  AllProviders,
}