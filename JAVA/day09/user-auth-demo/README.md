# 三层架构 + Lombok 示例项目

## 项目结构

```
user-auth-demo/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/example/userauth/
│   │   │   ├── UserAuthApplication.java          # 主应用类
│   │   │   ├── controller/UserController.java    # 控制层（接收请求）
│   │   │   ├── service/UserService.java          # 服务层（业务逻辑）
│   │   │   ├── repository/UserRepository.java    # 数据访问层
│   │   │   └── model/User.java                   # 数据模型
│   │   └── resources/
│   │       └── application.properties            # 配置文件
│   └── test/
│       └── java/com/example/userauth/
│           └── UserAuthApplicationTests.java     # 测试类
└── README.md
```

## 技术栈

- Java 8
- Spring Boot 2.7.18
- Lombok
- Maven

## 功能实现

### 1. 注册接口

**POST** `/api/users/register`

请求体：
```json
{
  "username": "admin",
  "password": "123456",
  "email": "admin@example.com",
  "fullName": "Admin User"
}
```

响应：
- 成功：`"User registered successfully"`
- 失败：`"Username already exists"`

### 2. 登录接口

**POST** `/api/users/login`

请求体：
```json
{
  "username": "admin",
  "password": "123456"
}
```

响应：
- 成功：用户信息
- 失败：`"Invalid username or password"`

## 运行项目

### 1. 编译项目

```bash
cd f:\MYS\skills\java\day09\user-auth-demo
mvn clean install
```

### 2. 运行项目

```bash
mvn spring-boot:run
```

### 3. 测试接口

使用Postman或curl测试接口：

#### 注册测试
```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "123456", "email": "admin@example.com", "fullName": "Admin User"}'
```

#### 登录测试
```bash
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "123456"}'
```

## 技术特点

1. **三层架构**：
   - Controller层：处理HTTP请求和响应
   - Service层：实现业务逻辑
   - Repository层：处理数据存储

2. **Lombok使用**：
   - `@Data`：自动生成getter、setter、toString等方法
   - `@Builder`：支持建造者模式创建对象

3. **内存存储**：使用HashMap存储用户数据，适合演示目的

4. **异常处理**：简单的运行时异常处理

## 注意事项

- 本项目使用内存存储，重启应用后数据会丢失
- 密码明文存储，仅用于演示，生产环境应使用加密存储
- 没有实现JWT或其他认证机制，仅做功能演示