
import * as yup from 'yup';
export const userSchema = yup.object().shape({
    id: yup.number().required(),
    full_name: yup.string().required(),
    email: yup.string().email().required(),
    username: yup.string().required(),
    address: yup.string().min(8).required(),
    profile_picture: yup.string().required(),
    gender: yup.string().required(),
    country: yup.string().required(),
    bio: yup.string().max(200),
})

