import java.util.ArrayList;
import java.util.List;
public class ListDemo {
  public static void main(String[] args){
     List<String> list = new ArrayList<String>();
     list.add("张三");
     list.add("李四");
     list.add("王五");
     System.out.println(list);

     for(int i = 0; i < list.size(); i++){
       System.out.println(list.get(i));
     }
  }
}