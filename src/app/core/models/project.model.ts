export interface IProject {
    _id: String,
    title: String,
    description: String
    stack: String[],
    type: String,
    githubUrl: String,
    imageUrl: String|null
}