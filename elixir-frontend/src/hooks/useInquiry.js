import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import inquiryService from '../services/inquiryService'
import toast from 'react-hot-toast'

export const useSubmitInquiry = () => {
  return useMutation({
    mutationFn: inquiryService.submitInquiry,
    onSuccess: (data) => {
      toast.success(data.data.message || 'Inquiry submitted successfully!')
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to submit inquiry'
      toast.error(message)
    }
  })
}

export const useInquiries = (params = {}) => {
  return useQuery({
    queryKey: ['inquiries', params],
    queryFn: () => inquiryService.getAllInquiries(params),
    select: (data) => data.data
  })
}

export const useInquiry = (id) => {
  return useQuery({
    queryKey: ['inquiry', id],
    queryFn: () => inquiryService.getInquiryById(id),
    select: (data) => data.data.data,
    enabled: !!id
  })
}

export const useUpdateInquiry = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }) => inquiryService.updateInquiry(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Inquiry updated successfully!')
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to update inquiry'
      toast.error(message)
    }
  })
}

export const useAddNote = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, text }) => inquiryService.addNote(id, text),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['inquiry', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Note added successfully!')
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to add note'
      toast.error(message)
    }
  })
}

export const useDeleteInquiry = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: inquiryService.deleteInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
      toast.success('Inquiry deleted successfully!')
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to delete inquiry'
      toast.error(message)
    }
  })
}

export const useExportInquiries = () => {
  return useMutation({
    mutationFn: inquiryService.exportCSV,
    onSuccess: (response) => {
      // Create blob and download
      const blob = new Blob([response.data], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `inquiries-${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast.success('Inquiries exported successfully!')
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Failed to export inquiries'
      toast.error(message)
    }
  })
}