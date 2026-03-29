// 基础API URL
const API_BASE_URL = 'http://localhost:8090/api/users';

// 选项卡切换
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;
        
        // 切换按钮状态
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // 切换内容
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabId).classList.add('active');
    });
});

// 登录表单提交
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const messageDiv = document.getElementById('loginMessage');
    
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        if (response.ok) {
            const user = await response.json();
            showSuccessMessage('登录成功', 'success', messageDiv);
            
            // 显示用户信息
            document.getElementById('userInfo').innerHTML = `
                <p><strong>用户名：</strong>${user.username}</p>
                <p><strong>邮箱：</strong>${user.email}</p>
                <p><strong>姓名：</strong>${user.fullName}</p>
            `;
            
            // 切换到成功页面
            setTimeout(() => {
                tabContents.forEach(content => content.classList.remove('active'));
                document.getElementById('success').classList.add('active');
            }, 1000);
        } else {
            const error = await response.text();
            showSuccessMessage(error, 'error', messageDiv);
        }
    } catch (error) {
        showSuccessMessage('网络错误，请稍后重试', 'error', messageDiv);
        console.error('登录错误:', error);
    }
});

// 注册表单提交
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const email = document.getElementById('email').value;
    const fullName = document.getElementById('fullName').value;
    const messageDiv = document.getElementById('registerMessage');
    
    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password, email, fullName })
        });
        
        if (response.ok) {
            const message = await response.text();
            showSuccessMessage(message, 'success', messageDiv);
            
            // 清空表单
            document.getElementById('registerForm').reset();
            
            // 切换到登录页面
            setTimeout(() => {
                tabBtns.forEach(btn => btn.classList.remove('active'));
                document.querySelector('[data-tab="login"]').classList.add('active');
                
                tabContents.forEach(content => content.classList.remove('active'));
                document.getElementById('login').classList.add('active');
            }, 1500);
        } else {
            const error = await response.text();
            showSuccessMessage(error, 'error', messageDiv);
        }
    } catch (error) {
        showSuccessMessage('网络错误，请稍后重试', 'error', messageDiv);
        console.error('注册错误:', error);
    }
});

// 退出登录
document.getElementById('logoutBtn').addEventListener('click', () => {
    // 切换到登录页面
    tabBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-tab="login"]').classList.add('active');
    
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById('login').classList.add('active');
    
    // 清空表单
    document.getElementById('loginForm').reset();
});

// 显示消息
function showSuccessMessage(message, type, element) {
    element.textContent = message;
    element.className = `message ${type}`;
    
    // 3秒后清除消息
    setTimeout(() => {
        element.textContent = '';
        element.className = 'message';
    }, 3000);
}