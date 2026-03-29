import java.lang.Thread;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
class MyThread extends Thread{
  @Override
  public void run(){
    System.out.println("线程1");
  }
}

class MyRunnable implements Runnable{
  @Override
  public void run(){
    System.out.println("线程2");
  }
}

public class ThreadDemo { 
  public static void main(String[] args){
    MyThread t1 = new MyThread();
    t1.start();
    MyRunnable r1 = new MyRunnable();
    Thread t2 = new Thread(r1);
    t2.start();
    // 线程池
    ExecutorService es = Executors.newCachedThreadPool();
    es.execute(new MyRunnable());
    es.shutdown();
  }
}
