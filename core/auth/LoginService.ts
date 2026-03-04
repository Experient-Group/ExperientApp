
export interface LoginResponse {
  accessToken: string;
}

// FAKE login request

// IN PROD ..
//  - This might call fetch/axios
//  - Interceptors would attach cookies
//  - Error mapping would be centralized (datadog)
//  - Error mapping would be centralized (datadog)
//  - Error mapping would be centralized (datadog)


// 

export async function login(
  username: string,
  password: string,
): Promise<LoginResponse> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username.trim() && password.trim()) {
        resolve({ accessToken: crypto.randomUUID() });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 790);
  });
}
