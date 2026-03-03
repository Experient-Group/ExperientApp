
export async function login(username: string, password: string) {
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username && password) {
        resolve({
          accessToken: 'abc123',
          refreshToken: 'xyz789',
        })
      } else {
        reject(new Error('wrong creds!'))
      }
    }, 800)
  })
}
