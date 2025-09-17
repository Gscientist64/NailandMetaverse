import * as yup from 'yup'

export const MessagesSchema = yup.object({
    imageSrc: yup.string().required('required'),
    name: yup.string().required('required'),
    payload: yup.string().required('required'),
    online: yup.boolean().required('required'),
    lastSeen: yup.number(),
    archieve: yup.boolean().required('required'),
    // lastSeen: yup.date().required('required'),
    unread: yup.number()
})