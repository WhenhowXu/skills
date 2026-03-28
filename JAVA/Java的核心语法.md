# Java 核心语法完整指南

> 面向对象：有编程经验的开发者（特别是前端转后端）
> 目标：系统掌握 Java 核心语法，建立扎实的语言基础

---

## 目录

1. [基础语法](#一基础语法)
2. [面向对象编程](#二面向对象编程)
3. [集合框架](#三集合框架)
4. [异常处理](#四异常处理)
5. [泛型](#五泛型)
6. [注解](#六注解)
7. [Lambda 表达式与 Stream API](#七lambda表达式与stream-api)
8. [输入输出（IO）](#八输入输出io)
9. [多线程与并发](#九多线程与并发)
10. [反射](#十反射)
11. [对比速查表](#十一对比速查表前端-vs-java)

---

## 一、基础语法

### 1.1 基本数据类型

| 类型    | 字节 | 取值范围       | 默认值   |
| ------- | ---- | -------------- | -------- |
| byte    | 1    | -128 ~ 127     | 0        |
| short   | 2    | -32768 ~ 32767 | 0        |
| int     | 4    | -2³¹ ~ 2³¹-1   | 0        |
| long    | 8    | -2⁶³ ~ 2⁶³-1   | 0L       |
| float   | 4    | 单精度浮点数   | 0.0f     |
| double  | 8    | 双精度浮点数   | 0.0d     |
| char    | 2    | 0 ~ 65535      | '\u0000' |
| boolean | -    | true/false     | false    |

```java
// 声明与初始化
int age = 25;
double price = 99.99;
boolean isActive = true;
char grade = 'A';

// 包装类（用于集合等场景）
Integer count = 100;
Double score = 98.5;
Boolean flag = false;
```

### 1.2 变量与常量

```java
// 局部变量
int number = 10;

// 实例变量（属于对象）
class Person {
    String name;  // 实例变量
}

// 静态变量（属于类）
class Counter {
    static int count = 0;  // 静态变量
}

// 常量（使用 final 关键字）
final double PI = 3.14159;
```

### 1.3 运算符

```java
// 算术运算符
int sum = 10 + 5;      // 15
int diff = 10 - 5;     // 5
int product = 10 * 5;  // 50
int quotient = 10 / 5; // 2
int remainder = 10 % 3; // 1

// 关系运算符
boolean isEqual = (10 == 5);   // false
boolean isGreater = (10 > 5);  // true

// 逻辑运算符
boolean and = true && false;   // false
boolean or = true || false;    // true
boolean not = !true;           // false

// 位运算符（了解即可）
int result = 5 & 3;  // 1 (0101 & 0011 = 0001)
```

### 1.4 流程控制

```java
// if-else
if (score >= 90) {
    System.out.println("优秀");
} else if (score >= 60) {
    System.out.println("及格");
} else {
    System.out.println("不及格");
}

// switch（支持 String、枚举、整数）
switch (day) {
    case "Monday":
        System.out.println("周一");
        break;
    case "Friday":
        System.out.println("周五");
        break;
    default:
        System.out.println("其他");
}

// for 循环
for (int i = 0; i < 10; i++) {
    System.out.println(i);
}

// 增强 for 循环（forEach）
int[] numbers = {1, 2, 3, 4, 5};
for (int num : numbers) {
    System.out.println(num);
}

// while 循环
int i = 0;
while (i < 10) {
    System.out.println(i);
    i++;
}

// do-while（至少执行一次）
int j = 0;
do {
    System.out.println(j);
    j++;
} while (j < 10);
```

### 1.5 数组

```java
// 声明与初始化
int[] arr1 = new int[5];           // 长度为5的数组，默认值为0
int[] arr2 = {1, 2, 3, 4, 5};      // 直接初始化
int[] arr3 = new int[]{1, 2, 3};   // 匿名数组

// 二维数组
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// 访问元素
int first = arr2[0];  // 1
arr2[0] = 10;         // 修改

// 数组长度
int len = arr2.length;  // 5
```

## 二、面向对象编程

### 2.1 类与对象

```java
// 定义类
public class Student {
    // 属性（字段）
    private String name;
    private int age;

    // 构造器
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    // 无参构造器
    public Student() {}

    // 方法
    public void study() {
        System.out.println(name + "正在学习");
    }

    // getter/setter
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}

// 创建对象
Student student = new Student("张三", 20);
student.study();
```

### 2.2 三大特性

1. 封装（Encapsulation）：将属性私有化，通过方法访问。

```java
public class BankAccount {
    private double balance;  // 私有属性

    // 提供公共访问方法
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}
```

2. 继承（Inheritance）：子类继承父类的属性和方法。

```java
// 父类
public class Animal {
    protected String name;

    public void eat() {
        System.out.println(name + "正在吃");
    }
}

// 子类
public class Dog extends Animal {
    public Dog(String name) {
        this.name = name;
    }

    // 方法重写
    @Override
    public void eat() {
        System.out.println(name + "正在吃狗粮");
    }

    // 子类特有方法
    public void bark() {
        System.out.println("汪汪汪");
    }
}
```

3. 多态（Polymorphism）：同一个方法，不同的对象执行不同的行为。

```java
// 父类引用指向子类对象
Animal animal = new Dog("旺财");
animal.eat();  // 调用子类重写的方法

// 方法重载（编译时多态）
public class Calculator {
    public int add(int a, int b) {
        return a + b;
    }

    public double add(double a, double b) {
        return a + b;
    }
}
```

### 2.3 接口与抽象类
```java
// 接口（定义规范）
public interface Flyable {
    // 常量
    int MAX_SPEED = 1000;
    
    // 抽象方法
    void fly();
    
    // 默认方法（Java 8+）
    default void land() {
        System.out.println("降落");
    }
    
    // 静态方法（Java 8+）
    static void test() {
        System.out.println("测试");
    }
}

// 抽象类（部分实现）
public abstract class Bird {
    protected String name;
    
    public Bird(String name) {
        this.name = name;
    }
    
    // 抽象方法（子类必须实现）
    public abstract void sing();
    
    // 具体方法
    public void sleep() {
        System.out.println(name + "在睡觉");
    }
}

// 实现接口
public class Sparrow extends Bird implements Flyable {
    public Sparrow(String name) {
        super(name);
    }
    
    @Override
    public void sing() {
        System.out.println("叽叽喳喳");
    }
    
    @Override
    public void fly() {
        System.out.println(name + "在飞");
    }
}
```
### 2.4 关键字
| 关键字 | 作用 | 代码示例 |
|-------|------|---------|
| `static` | 静态成员，属于类而不是实例 | `static int count = 0;` |
| `final` | 修饰类（不可继承）、方法（不可重写）、变量（常量） | `final double PI = 3.14;` |
| `this` | 引用当前对象 | `this.name = name;` |
| `super` | 引用父类对象 | `super(name);` |
| `abstract` | 抽象类/方法 | `abstract void draw();` |
| `interface` | 定义接口 | `interface Drawable {}` |
| `extends` | 继承类 | `class Dog extends Animal {}` |
| `implements` | 实现接口 | `class Circle implements Drawable {}` |

## 三、集合框架

### 3.1 常用集合

| 集合类型 | 接口 | 实现类 | 特点 |
|---------|------|--------|------|
| 列表 | List | ArrayList, LinkedList, Vector | 有序，可重复 |
| 集合 | Set | HashSet, TreeSet, LinkedHashSet | 无序，不可重复 |
| 映射 | Map | HashMap, TreeMap, LinkedHashMap | 键值对，键唯一 |

```java
// List 示例
List<String> list = new ArrayList<>();
list.add("Java");
list.add("Python");
list.get(0);  // 获取第一个元素

// Set 示例
Set<String> set = new HashSet<>();
set.add("Java");
set.add("Java");  // 重复元素不会被添加

// Map 示例
Map<String, Integer> map = new HashMap<>();
map.put("Java", 1);
map.get("Java");  // 获取值
```

## 四、异常处理

```java
// try-catch-finally
try {
    // 可能抛出异常的代码
    int result = 10 / 0;
} catch (ArithmeticException e) {
    // 捕获异常
    System.out.println("除数不能为0");
} finally {
    // 无论是否异常都会执行
    System.out.println("执行完毕");
}

// 抛出异常
public void checkAge(int age) throws IllegalArgumentException {
    if (age < 0) {
        throw new IllegalArgumentException("年龄不能为负数");
    }
}
```

## 五、泛型

```java
// 泛型类
public class Box<T> {
    private T content;
    
    public void setContent(T content) {
        this.content = content;
    }
    
    public T getContent() {
        return content;
    }
}

// 使用泛型
Box<String> stringBox = new Box<>();
stringBox.setContent("Hello");

// 泛型方法
public <T> T getFirstElement(List<T> list) {
    return list.get(0);
}
```

## 六、注解

```java
// 内置注解
@Override  // 重写父类方法
@Deprecated  // 标记已过时
@SuppressWarnings("unchecked")  // 抑制警告

// 自定义注解
@interface MyAnnotation {
    String value() default "";
    int number() default 0;
}

// 使用注解
@MyAnnotation(value = "test", number = 1)
public class TestClass {
}
```

## 七、Lambda 表达式与 Stream API

```java
// Lambda 表达式
Runnable runnable = () -> System.out.println("Hello");

// Stream API
List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
int sum = numbers.stream()
                .filter(n -> n % 2 == 0)  // 过滤偶数
                .mapToInt(n -> n * 2)     // 映射为原来的2倍
                .sum();                   // 求和

// 方法引用
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
names.forEach(System.out::println);  // 方法引用
```

## 八、输入输出（IO）

```java
// 文件读取
try (BufferedReader br = new BufferedReader(new FileReader("file.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    e.printStackTrace();
}

// 文件写入
try (BufferedWriter bw = new BufferedWriter(new FileWriter("output.txt"))) {
    bw.write("Hello, World!");
} catch (IOException e) {
    e.printStackTrace();
}
```

## 九、多线程与并发

```java
// 继承 Thread 类
class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println("Thread running");
    }
}

// 实现 Runnable 接口
class MyRunnable implements Runnable {
    @Override
    public void run() {
        System.out.println("Runnable running");
    }
}

// 启动线程
MyThread thread = new MyThread();
thread.start();

// 使用线程池
ExecutorService executor = Executors.newFixedThreadPool(5);
executor.execute(new MyRunnable());
executor.shutdown();
```

## 十、反射

```java
// 获取 Class 对象
Class<?> clazz = Student.class;

// 创建实例
Object obj = clazz.newInstance();

// 获取方法
Method method = clazz.getMethod("study");

// 调用方法
method.invoke(obj);

// 获取字段
Field field = clazz.getDeclaredField("name");
field.setAccessible(true);  // 设置可访问
field.set(obj, "李四");  // 设置值
```

## 十一、对比速查表（前端 vs Java）

| 特性 | 前端（JavaScript） | Java |
|------|-------------------|------|
| 数据类型 | 动态类型 | 静态类型 |
| 类定义 | class 关键字 | class 关键字 |
| 继承 | extends（ES6+） | extends |
| 接口 | 无（TypeScript 有） | interface |
| 多线程 | 单线程（Web Worker 除外） | 多线程 |
| 异常处理 | try-catch | try-catch-finally |
| 包管理 | npm/yarn | Maven/Gradle |
| 运行环境 | 浏览器/Node.js | JVM |