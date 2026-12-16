import { toast } from "sonner"

export async function apiToast(apiCall, messages) {
  const toastId = toast.loading(messages.loading || "Please wait...")

  try {
    const response = await apiCall

    toast.success(messages.success || "Operation completed successfully.", {
      id: toastId,
    })

    console.log(response.data)

    return response.data
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        messages.error ||
        "Something went wrong!",
      { id: toastId }
    )

    throw error
  }
}
