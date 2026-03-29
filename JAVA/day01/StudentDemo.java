public class StudentDemo { 
  public static void main(String[] args) { 
    Student s1 = new Student();
    Student s2 = new Student("张三", 18, "男", "北京", "123456789");
    System.out.println(s1.name);
    System.out.println(s2.name);
    System.out.println(s2.age);
    System.out.println(s2.sex);
    System.out.println(s2.address);
    System.out.println(s2.phone);
    s2.introduce();
    s2.eat();
    s2.sleep();
  }
}

class Student {
  String name;
  int age;
  String sex;
  String address;
  String phone;
  // 构造器
  public Student() {
    System.out.println("无参构造器");
  }
  // 有参构造器
  public Student(String name, int age, String sex, String address, String phone) {
    this.name = name;
    this.age = age;
    this.sex = sex;
    this.address = address;
    this.phone = phone;
    System.out.println("有参构造器");
  }
  public void eat() {
    System.out.println(name + "吃吃吃");
  }

  public void introduce() {
    System.out.println("姓名：" + name + "，年龄：" + age + "，性别：" + sex + "，地址：" + address + "，电话：" + phone);
  }

  public void sleep() {
    System.out.println(name + "睡觉");
  }
}
