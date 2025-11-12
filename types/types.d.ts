
export type User={
    id:string;
    username:string;
    name:string;
    fullName?:string
    image:string;
    bio:string;
}

export type Post = {
    id:string;
    createdAt:string;
    content:string;
    user_id:string;
    image?:string;
    user:User;
    parent_id:string|null;
    parent:Post|null;
    replies:Post[]
}