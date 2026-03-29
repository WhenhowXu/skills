# Spring Boot Demo 项目

这是一个基于 Spring Boot 和 Maven 的示例项目。

## 项目结构

```
demo/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/demo/
│   │   │       ├── DemoApplication.java
│   │   │       └── HelloController.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
│       └── java/
│           └── com/example/demo/
│               └── DemoApplicationTests.java
```

## 技术栈

- Java 8
- Spring Boot 2.7.18
- Maven

## 快速开始

### 1. 编译项目

```bash
mvn clean install
```

### 2. 运行项目

```bash
mvn spring-boot:run
```

### 3. 访问应用

- 主页: http://localhost:8080/
- Hello接口: http://localhost:8080/hello

## API 接口

| 接口 | 方法 | 描述 |
|------|------|------|
| `/` | GET | 欢迎页面 |
| `/hello` | GET | 返回Hello消息 |

## 注意事项

- 确保已安装 Java 8 或更高版本
- 确保已安装 Maven
- 首次运行时会自动下载依赖包，可能需要较长时间