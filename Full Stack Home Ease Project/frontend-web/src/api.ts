import axios from 'axios';

// 🎯 CENTRAL PRODUCTION ENDPOINT GATEWAY BINDING
// Mapped flawlessly with your microservices gateway proxy port (9080)
export const apiClient = axios.create({
    baseURL: 'http://localhost:9080/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// ========================================================
// 🔒 REQUEST INTERCEPTOR MATRIX (PRESERVED)
// Yeh hai interceptor jo har request mein chupka se token chipka dega
// ========================================================
apiClient.interceptors.request.use(
    (config) => {
        // Browser ki memory se token uthao
        const token = localStorage.getItem('token');
        
        // 🛡️ AIRTIGHT FILTER: Token exist karne par aur uski string invalid state block na hone par hi inject karega
        if (token && token !== 'null' && token !== 'undefined') {
            // Dhyan dena: 'Bearer ' ke baad ek space zaroori hai!
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);