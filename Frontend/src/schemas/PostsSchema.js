import * as yup from "yup";

export const usersPostSchema = yup.object({
    userImage: yup.string(),
    userName: yup.string(),
    lastseen: yup.string(),
    followTag: yup.string(),
    postContent: yup.string(),
    postHashTags: yup.array().of(yup.string()),
    userImage2: yup.string(),
    postHeader: yup.string(),
    postLinks: yup.array(),
    userImage3: yup.string(),
    userName2: yup.string(),
    userContent2: yup.string(),
    likes: yup.string(),
    loves: yup.string(),
    comments: yup.string(),
    messages: yup.string(),
})