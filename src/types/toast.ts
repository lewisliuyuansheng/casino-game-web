import { showNotification } from '@mantine/notifications';

export const showErrorToast = (message: string) => {
  showNotification({
    title: 'Error',
    message,
    color: 'red',
  });
};

export const showSuccessToast = (message: string) => {
  showNotification({
    title: 'Success',
    message,
    color: 'green',
  });
};
