// export const GetPosts = async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//         method: 'Get'
//     });
//     return await response.json();
// }
// export const GetRandomUser = async () =>{
//     const response = await fetch('https://randomuser.me/api/',{
//         method: 'Get'
//     });
//     return await response.json();
// }
export const Api = async ( ) => {
    const apiwork = await fetch('https://ecom-api-chi.vercel.app/auth/register',{
        method:'POST',
    });
    return await apiwork.json(); 
}