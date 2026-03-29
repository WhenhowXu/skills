public class InheritanceDemo {
  public static void main(String[] args){
    Dog dog = new Dog();
    dog.name = "旺财";
    dog.eat();
    System.out.println(dog.name);
  }
}

class Animal{ 
 protected String name;
 public Animal(){
  name = "动物";
 }
 Animal(String name){
  name = "动物";
 }
 public void eat(){
  System.out.println(name + "吃东西");
 }
}

class Dog extends Animal{ 
 public void eat(){
  System.out.println(name + "吃骨头");
 }
}