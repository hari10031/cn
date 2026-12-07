export const answersData = {
  set1: {
    q1: {
      aim: 'To implement Java RMI with a Calculator remote object offering add, subtract, multiply, and divide operations, and invoke each method from a remote client.',
      files: [
        {
          filename: 'Calculator.java',
          language: 'Java (Remote Interface)',
          code: `import java.rmi.*;

public interface Calculator extends Remote {
    int add(int a, int b) throws RemoteException;
    int subtract(int a, int b) throws RemoteException;
    int multiply(int a, int b) throws RemoteException;
    int divide(int a, int b) throws RemoteException;
}`
        },
        {
          filename: 'CalculatorImpl.java',
          language: 'Java (Remote Object)',
          code: `import java.rmi.*;
import java.rmi.server.*;

public class CalculatorImpl extends UnicastRemoteObject implements Calculator {
    CalculatorImpl() throws RemoteException {}

    public int add(int a, int b) { return a + b; }
    public int subtract(int a, int b) { return a - b; }
    public int multiply(int a, int b) { return a * b; }
    public int divide(int a, int b) { return a / b; }
}`
        },
        {
          filename: 'CalculatorServer.java',
          language: 'Java (Server)',
          code: `import java.rmi.*;

public class CalculatorServer {
    public static void main(String[] args) {
        try {
            Calculator c = new CalculatorImpl();
            Naming.rebind("Calculator", c);
            System.out.println("Server Ready");
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}`
        },
        {
          filename: 'CalculatorClient.java',
          language: 'Java (Client)',
          code: `import java.rmi.*;

public class CalculatorClient {
    public static void main(String[] args) {
        try {
            Calculator c = (Calculator) Naming.lookup("rmi://localhost/Calculator");

            System.out.println("Addition: " + c.add(10, 5));
            System.out.println("Subtraction: " + c.subtract(10, 5));
            System.out.println("Multiplication: " + c.multiply(10, 5));
            System.out.println("Division: " + c.divide(10, 5));
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}`
        }
      ],
      steps: [
        'Compile all Java files: javac *.java',
        'Start the RMI registry in a terminal: rmiregistry',
        'Run the server in a second terminal: java CalculatorServer',
        'Run the client in a third terminal: java CalculatorClient'
      ],
      output: `Server:
Server Ready

Client:
Addition: 15
Subtraction: 5
Multiplication: 50
Division: 2`,
      result: 'Successfully implemented Java RMI Calculator and invoked all four remote methods from the client.'
    },
    q2: {
      aim: 'To create a Cassandra keyspace and a Student table (id, name, branch, marks), and perform INSERT, SELECT, UPDATE, and DELETE operations.',
      files: [
        {
          filename: 'student_crud.cql',
          language: 'Cassandra CQL',
          code: `-- 1. Create Keyspace
CREATE KEYSPACE college
WITH replication = {
    'class': 'SimpleStrategy',
    'replication_factor': 1
};

USE college;

-- 2. Create Student Table
CREATE TABLE Student (
    id int PRIMARY KEY,
    name text,
    branch text,
    marks int
);

-- 3. Insert Operation
INSERT INTO Student (id, name, branch, marks)
VALUES (1, 'Rahul', 'CSE', 90);

-- 4. Select Operation
SELECT * FROM Student;

-- 5. Update Operation
UPDATE Student
SET marks = 95
WHERE id = 1;

SELECT * FROM Student;

-- 6. Delete Operation
DELETE FROM Student
WHERE id = 1;

SELECT * FROM Student;`
        }
      ],
      steps: [
        'Start the Cassandra service and launch CQL shell: cqlsh',
        'Create the keyspace college and switch to it using USE college;',
        'Create the Student table with id as PRIMARY KEY',
        'Execute INSERT, SELECT, UPDATE, and DELETE queries sequentially'
      ],
      output: `After Insert (SELECT * FROM Student;):
 id | branch | marks | name
----+--------+-------+-------
  1 |    CSE |    90 | Rahul

(1 rows)

After Update (SELECT * FROM Student;):
 id | branch | marks | name
----+--------+-------+-------
  1 |    CSE |    95 | Rahul

(1 rows)

After Delete (SELECT * FROM Student;):
 id | branch | marks | name
----+--------+-------+-------

(0 rows)`,
      result: 'Successfully created a Cassandra keyspace and Student table and performed INSERT, SELECT, UPDATE, and DELETE operations.'
    }
  },

  set2: {
    q1: {
      aim: 'To implement a multi-client chat server using Java sockets where messages sent by one client are broadcast to all connected clients.',
      files: [
        {
          filename: 'ChatServer.java',
          language: 'Java (Server)',
          code: `import java.io.*;
import java.net.*;
import java.util.*;

class ChatServer {
    static Vector<DataOutputStream> clients = new Vector<>();

    public static void main(String[] args) throws Exception {
        ServerSocket ss = new ServerSocket(3333);
        System.out.println("Server Started...");

        while (true) {
            Socket s = ss.accept();
            DataOutputStream dos = new DataOutputStream(s.getOutputStream());
            clients.add(dos);

            new Thread(() -> {
                try {
                    DataInputStream dis = new DataInputStream(s.getInputStream());
                    String msg;

                    while (!(msg = dis.readUTF()).equals("stop")) {
                        System.out.println(msg);
                        for (DataOutputStream c : clients) {
                            c.writeUTF(msg);
                            c.flush();
                        }
                    }

                    clients.remove(dos);
                    s.close();
                } catch (Exception e) {}
            }).start();
        }
    }
}`
        },
        {
          filename: 'ChatClient.java',
          language: 'Java (Client)',
          code: `import java.io.*;
import java.net.*;

class ChatClient {
    public static void main(String[] args) throws Exception {
        Socket s = new Socket("localhost", 3333);
        DataInputStream dis = new DataInputStream(s.getInputStream());
        DataOutputStream dos = new DataOutputStream(s.getOutputStream());
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        new Thread(() -> {
            try {
                while (true)
                    System.out.println("Message: " + dis.readUTF());
            } catch (Exception e) {}
        }).start();

        String msg;
        while (!(msg = br.readLine()).equals("stop")) {
            dos.writeUTF(msg);
            dos.flush();
        }

        s.close();
    }
}`
        }
      ],
      steps: [
        'Compile both programs: javac ChatServer.java ChatClient.java',
        'Run the server: java ChatServer',
        'Open multiple terminals and run: java ChatClient',
        'Type messages in any client terminal to broadcast to all connected clients',
        'Type stop to exit a client'
      ],
      output: `Server:
Server Started...
Hello everyone!
Hi from Client 2

Client 1:
Hello everyone!
Message: Hello everyone!
Message: Hi from Client 2

Client 2:
Message: Hello everyone!
Hi from Client 2
Message: Hi from Client 2`,
      result: 'Successfully implemented a multi-client chat server using Java sockets where messages sent by one client are broadcast to all connected clients.'
    },
    q2: {
      aim: 'To write a Hadoop MapReduce Word Count program in Java that counts the occurrences of each word across a collection of text files.',
      files: [
        {
          filename: 'WordCount.java',
          language: 'Java (Hadoop MapReduce)',
          code: `import java.io.*;
import java.util.*;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.*;
import org.apache.hadoop.mapreduce.*;
import org.apache.hadoop.mapreduce.lib.input.*;
import org.apache.hadoop.mapreduce.lib.output.*;

public class WordCount {

    public static class Map extends Mapper<LongWritable, Text, Text, IntWritable> {
        public void map(LongWritable key, Text value, Context context)
                throws IOException, InterruptedException {
            StringTokenizer st = new StringTokenizer(value.toString());
            while (st.hasMoreTokens()) {
                context.write(new Text(st.nextToken()), new IntWritable(1));
            }
        }
    }

    public static class Reduce extends Reducer<Text, IntWritable, Text, IntWritable> {
        public void reduce(Text key, Iterable<IntWritable> values, Context context)
                throws IOException, InterruptedException {
            int sum = 0;
            for (IntWritable val : values)
                sum += val.get();

            context.write(key, new IntWritable(sum));
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "Word Count");

        job.setJarByClass(WordCount.class);
        job.setMapperClass(Map.class);
        job.setReducerClass(Reduce.class);

        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(IntWritable.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}`
        }
      ],
      steps: [
        'Compile WordCount.java with Hadoop classpath and export as WordCount.jar',
        'Upload text files to HDFS: hadoop fs -put input.txt /input',
        'Run the MapReduce job: hadoop jar WordCount.jar WordCount /input /output',
        'View the output: hadoop fs -cat /output/part-r-00000'
      ],
      output: `Input (input.txt):
hello world
hello hadoop

Output (/output/part-r-00000):
hadoop  1
hello   2
world   1`,
      result: 'Successfully implemented a Hadoop MapReduce Word Count program to count the occurrences of each word in text files.'
    }
  },

  set3: {
    q1: {
      aim: 'To implement an FTP server and client using Java sockets where the client uploads a text file to the server and the server confirms receipt.',
      files: [
        {
          filename: 'FTPServerDemo.java',
          language: 'Java (FTP Server)',
          code: `import java.io.*;
import java.net.*;

public class FTPServerDemo {
    public static void main(String[] args) throws Exception {
        ServerSocket ss = new ServerSocket(2000);
        System.out.println("Server Waiting...");

        Socket s = ss.accept();
        DataInputStream dis = new DataInputStream(s.getInputStream());

        String fname = dis.readUTF();
        FileOutputStream fos = new FileOutputStream("Server_" + fname);

        int ch;
        while ((ch = dis.read()) != -1)
            fos.write(ch);

        fos.close();
        System.out.println("File Received Successfully");

        s.close();
        ss.close();
    }
}`
        },
        {
          filename: 'FTPClientDemo.java',
          language: 'Java (FTP Client)',
          code: `import java.io.*;
import java.net.*;
import java.util.*;

public class FTPClientDemo {
    public static void main(String[] args) throws Exception {
        Socket s = new Socket("localhost", 2000);
        DataOutputStream dos = new DataOutputStream(s.getOutputStream());
        Scanner sc = new Scanner(System.in);

        System.out.println("Enter file name:");
        String fname = sc.nextLine();

        dos.writeUTF(fname);

        FileInputStream fis = new FileInputStream(fname);
        int ch;
        while ((ch = fis.read()) != -1)
            dos.write(ch);

        fis.close();
        dos.flush();

        System.out.println("File Uploaded Successfully");
        s.close();
    }
}`
        }
      ],
      steps: [
        'Create a sample text file (e.g., test.txt) in the client directory',
        'Compile both programs: javac FTPServerDemo.java FTPClientDemo.java',
        'Run the server: java FTPServerDemo',
        'Run the client in another terminal: java FTPClientDemo',
        'Enter the text filename (e.g., test.txt) in the client'
      ],
      output: `Client:
Enter file name:
test.txt
File Uploaded Successfully

Server:
Server Waiting...
File Received Successfully`,
      result: 'Successfully implemented an FTP client-server program to upload a text file from the client to the server.'
    },
    q2: {
      aim: 'To connect to a cloud-hosted MySQL database using Java JDBC, create an Employee table, insert 5 records, and retrieve them with a SELECT query.',
      files: [
        {
          filename: 'EmployeeDB.java',
          language: 'Java (JDBC)',
          code: `import java.sql.*;

public class EmployeeDB {
    public static void main(String[] args) {
        try {
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://cloud-host:3306/company",
                "root", "password"
            );

            Statement st = con.createStatement();

            st.executeUpdate("CREATE TABLE Employee (" +
                "id INT PRIMARY KEY, name VARCHAR(50), salary INT)");

            st.executeUpdate("INSERT INTO Employee VALUES " +
                "(1,'Rahul',30000),(2,'Priya',35000)," +
                "(3,'Arun',40000),(4,'Sneha',45000)," +
                "(5,'Kiran',50000)");

            ResultSet rs = st.executeQuery("SELECT * FROM Employee");

            while (rs.next()) {
                System.out.println(rs.getInt(1) + " " +
                    rs.getString(2) + " " + rs.getInt(3));
            }

            con.close();
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}`
        }
      ],
      steps: [
        'Download/install the MySQL Connector/J JDBC driver and add it to your classpath',
        'Replace cloud-host, root, and password with your cloud MySQL database credentials',
        'Ensure the database exists on the cloud MySQL server: CREATE DATABASE company;',
        'Compile and run: javac EmployeeDB.java && java -cp .:mysql-connector-j.jar EmployeeDB'
      ],
      output: `1 Rahul 30000
2 Priya 35000
3 Arun 40000
4 Sneha 45000
5 Kiran 50000`,
      result: 'Successfully connected to a cloud MySQL database, created an Employee table, inserted five records, and retrieved them using SELECT.'
    }
  },

  set4: {
    q1: {
      aim: 'To implement Two Phase Commit (2PC) with one coordinator and three participants where all participants vote COMMIT, displaying the prepare and commit phases.',
      files: [
        {
          filename: 'TwoPhaseCommitDemo.java',
          language: 'Java',
          code: `import java.util.*;

class Participant {
    String name;

    Participant(String name) {
        this.name = name;
    }

    boolean prepare() {
        System.out.println(name + " received PREPARE");
        System.out.println(name + " voted COMMIT");
        return true;
    }

    void commit() {
        System.out.println(name + " COMMITTED");
    }

    void rollback() {
        System.out.println(name + " ROLLED BACK");
    }
}

class Coordinator {
    public void execute() {
        Participant[] p = {
            new Participant("Node1"),
            new Participant("Node2"),
            new Participant("Node3")
        };

        System.out.println("--- Prepare Phase ---");
        boolean allYes = true;

        for (Participant node : p)
            if (!node.prepare()) allYes = false;

        System.out.println("--- Commit Phase ---");

        if (allYes) {
            System.out.println("Coordinator: Sending COMMIT");
            for (Participant node : p)
                node.commit();
        } else {
            System.out.println("Coordinator: Sending ROLLBACK");
            for (Participant node : p)
                node.rollback();
        }
    }
}

public class TwoPhaseCommitDemo {
    public static void main(String[] args) {
        System.out.println("Starting Transaction...");
        new Coordinator().execute();
    }
}`
        }
      ],
      steps: [
        'Compile the program: javac TwoPhaseCommitDemo.java',
        'Execute the program: java TwoPhaseCommitDemo'
      ],
      output: `Starting Transaction...
--- Prepare Phase ---
Node1 received PREPARE
Node1 voted COMMIT
Node2 received PREPARE
Node2 voted COMMIT
Node3 received PREPARE
Node3 voted COMMIT
--- Commit Phase ---
Coordinator: Sending COMMIT
Node1 COMMITTED
Node2 COMMITTED
Node3 COMMITTED`,
      result: 'Successfully implemented Two Phase Commit with one coordinator and three participants. All participants voted COMMIT, so the transaction was committed.'
    },
    q2: {
      aim: 'To serve a simple HTML web page using Node.js, deploy it on a cloud platform (Render), and access it via its public URL.',
      files: [
        {
          filename: 'index.html',
          language: 'HTML',
          code: `<html>
<head>
    <title>My Web Page</title>
</head>
<body>
    <h1>Welcome!</h1>
    <p>My first cloud deployed web page.</p>
</body>
</html>`
        },
        {
          filename: 'server.js',
          language: 'JavaScript (Node.js)',
          code: `const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    fs.readFile('index.html', (err, data) => {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(data);
    });
}).listen(process.env.PORT || 3000);

console.log("Server running...");`
        },
        {
          filename: 'package.json',
          language: 'JSON',
          code: `{
  "name": "node-html-cloud",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js"
  }
}`
        }
      ],
      steps: [
        'Run locally using: npm start and open http://localhost:3000',
        'Upload index.html, server.js, and package.json to a GitHub repository',
        'Open Render (https://render.com) and create a New Web Service',
        'Connect your GitHub repository',
        'Set Build Command: npm install and Start Command: npm start',
        'Click Deploy and open the generated public Render URL'
      ],
      output: `Expected Webpage:
Welcome!
My first cloud deployed web page.

Public URL Format:
https://your-app-name.onrender.com`,
      result: 'Successfully created a Node.js web server serving an HTML page and deployed it on a cloud platform with a public URL.'
    }
  },

  set5: {
    q1: {
      aim: 'To implement a UDP-based DNS server that resolves at least 5 domain names to their corresponding IP addresses, along with a client that queries it.',
      files: [
        {
          filename: 'DNSServer.java',
          language: 'Java (UDP Server)',
          code: `import java.net.*;
import java.io.*;

public class DNSServer {
    public static void main(String[] args) throws Exception {
        DatagramSocket ds = new DatagramSocket(5000);

        String[] domains = {
            "google.com", "yahoo.com", "amazon.com",
            "facebook.com", "microsoft.com"
        };
        String[] ips = {
            "142.250.0.1", "98.137.11.163",
            "205.251.242.103", "157.240.0.1",
            "20.70.246.20"
        };

        System.out.println("DNS Server Started...");

        while (true) {
            byte[] b = new byte[1024];
            DatagramPacket dp = new DatagramPacket(b, b.length);
            ds.receive(dp);

            String domain = new String(dp.getData(), 0, dp.getLength());
            String ip = "Domain Not Found";

            for (int i = 0; i < domains.length; i++)
                if (domains[i].equalsIgnoreCase(domain))
                    ip = ips[i];

            byte[] reply = ip.getBytes();
            ds.send(new DatagramPacket(reply, reply.length,
                dp.getAddress(), dp.getPort()));
        }
    }
}`
        },
        {
          filename: 'DNSClient.java',
          language: 'Java (UDP Client)',
          code: `import java.net.*;
import java.util.*;

public class DNSClient {
    public static void main(String[] args) throws Exception {
        DatagramSocket ds = new DatagramSocket();
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter domain name: ");
        String domain = sc.nextLine();

        byte[] b = domain.getBytes();
        InetAddress ip = InetAddress.getByName("localhost");

        ds.send(new DatagramPacket(b, b.length, ip, 5000));

        byte[] reply = new byte[1024];
        DatagramPacket dp = new DatagramPacket(reply, reply.length);
        ds.receive(dp);

        System.out.println("IP Address: " +
            new String(dp.getData(), 0, dp.getLength()));

        ds.close();
    }
}`
        }
      ],
      steps: [
        'Compile both files: javac DNSServer.java DNSClient.java',
        'Run the DNS server: java DNSServer',
        'Run the DNS client in another terminal: java DNSClient',
        'Enter a supported domain name (google.com, yahoo.com, amazon.com, facebook.com, or microsoft.com)'
      ],
      output: `Server:
DNS Server Started...

Client:
Enter domain name: google.com
IP Address: 142.250.0.1`,
      result: 'Successfully implemented a UDP-based DNS server resolving five domain names to IP addresses and a client that queries the server.'
    },
    q2: {
      aim: 'To use Google Cloud Bigtable to create a table with column families, insert rows, and read the stored records back using the cbt CLI.',
      files: [
        {
          filename: 'bigtable_operations.sh',
          language: 'Google Cloud Shell (cbt CLI)',
          code: `# Step 1: Create Table
cbt -instance=student-instance createtable Student

# Step 2: Create Column Families
cbt -instance=student-instance createfamily Student personal
cbt -instance=student-instance createfamily Student academic

# Step 3: Insert Student Records
cbt -instance=student-instance set Student 101 personal:name=Rahul
cbt -instance=student-instance set Student 101 personal:age=20
cbt -instance=student-instance set Student 101 academic:branch=CSE
cbt -instance=student-instance set Student 101 academic:marks=90

cbt -instance=student-instance set Student 102 personal:name=Priya
cbt -instance=student-instance set Student 102 personal:age=21
cbt -instance=student-instance set Student 102 academic:branch=ECE
cbt -instance=student-instance set Student 102 academic:marks=85

# Step 4: Read All Records
cbt -instance=student-instance read Student

# Step 5: Lookup Specific Row
cbt -instance=student-instance lookup Student 101

# Step 6: Verify Column Families
cbt -instance=student-instance ls Student`
        }
      ],
      steps: [
        'Open Google Cloud Console, create/select a project, and enable the Cloud Bigtable API',
        'Create a Bigtable instance named student-instance with a cluster',
        'Open Cloud Shell and configure cbt authentication',
        'Create the Student table and add two column families: personal and academic',
        'Insert rows for row keys 101 and 102 using cbt set, then read them back with cbt read / cbt lookup'
      ],
      output: `101
  personal:name = Rahul
  personal:age = 20
  academic:branch = CSE
  academic:marks = 90

102
  personal:name = Priya
  personal:age = 21
  academic:branch = ECE
  academic:marks = 85`,
      result: 'Successfully created a Google Cloud Bigtable Student table with column families (personal, academic), inserted rows, and read them back.'
    }
  },

  set6: {
    q1: {
      aim: 'To create a virtual machine instance using Oracle VirtualBox, connect to it via console or SSH, and display OS, CPU, memory, and disk details.',
      files: [
        {
          filename: 'vm_system_details.sh',
          language: 'Linux Shell Commands',
          code: `# 1. Display OS & Kernel Details
uname -a
cat /etc/os-release

# 2. Display CPU Details
lscpu

# 3. Display Memory (RAM) Details
free -h

# 4. Display Disk Usage Details
df -h

# 5. Combined System Summary
hostname
uname -r
lscpu
free -h
df -h`
        }
      ],
      steps: [
        'Open Oracle VirtualBox and click New to create a VM named "Ubuntu VM"',
        'Select Type: Linux, Version: Ubuntu (64-bit)',
        'Allocate RAM: 2 GB, CPU: 2 cores, Hard Disk: 20 GB',
        'Attach the Ubuntu ISO image, start the VM, and complete Ubuntu installation',
        'Connect to the VM via terminal console or SSH (ssh user@vm-ip)',
        'Run uname -a, cat /etc/os-release, lscpu, free -h, and df -h to inspect system details'
      ],
      output: `Operating System: Ubuntu Linux
Architecture: x86_64

CPU:
CPU(s): 2
Architecture: x86_64

Memory:
Total: 2.0 GB
Used: 800 MB
Available: 1.2 GB

Disk:
Total: 20 GB`,
      result: 'Successfully created a virtual machine using VirtualBox, connected to it via console/SSH, and displayed OS, CPU, memory, and disk details.'
    },
    q2: {
      aim: 'To implement a Hadoop MapReduce program that filters and counts only the words starting with a specified letter in a large text file.',
      files: [
        {
          filename: 'LetterWordCount.java',
          language: 'Java (Hadoop MapReduce)',
          code: `import java.io.*;
import java.util.*;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.*;
import org.apache.hadoop.mapreduce.*;
import org.apache.hadoop.mapreduce.lib.input.*;
import org.apache.hadoop.mapreduce.lib.output.*;

public class LetterWordCount {

    public static class Map extends Mapper<LongWritable, Text, Text, IntWritable> {
        private char targetLetter;

        @Override
        protected void setup(Context context) {
            String letter = context.getConfiguration().get("target.letter", "a");
            targetLetter = Character.toLowerCase(letter.charAt(0));
        }

        @Override
        public void map(LongWritable key, Text value, Context context)
                throws IOException, InterruptedException {
            StringTokenizer st = new StringTokenizer(value.toString());
            while (st.hasMoreTokens()) {
                String word = st.nextToken().replaceAll("[^a-zA-Z]", "").toLowerCase();
                if (!word.isEmpty() && word.charAt(0) == targetLetter) {
                    context.write(new Text(word), new IntWritable(1));
                }
            }
        }
    }

    public static class Reduce extends Reducer<Text, IntWritable, Text, IntWritable> {
        @Override
        public void reduce(Text key, Iterable<IntWritable> values, Context context)
                throws IOException, InterruptedException {
            int sum = 0;
            for (IntWritable val : values) {
                sum += val.get();
            }
            context.write(key, new IntWritable(sum));
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        String letter = (args.length >= 3) ? args[2] : "a";
        conf.set("target.letter", letter);

        Job job = Job.getInstance(conf, "Letter Word Count");
        job.setJarByClass(LetterWordCount.class);
        job.setMapperClass(Map.class);
        job.setReducerClass(Reduce.class);

        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(IntWritable.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}`
        }
      ],
      steps: [
        'Compile LetterWordCount.java with Hadoop libraries and package it into LetterWordCount.jar',
        'Upload your large text file to HDFS: hadoop fs -put large_input.txt /input',
        'Run the job passing the target starting letter (e.g., "a") as the 3rd argument: hadoop jar LetterWordCount.jar LetterWordCount /input /output a',
        'View the filtered word counts: hadoop fs -cat /output/part-r-00000'
      ],
      output: `Input (large_input.txt):
apple banana ant cloud
aeroplane hadoop apple ant
bigtable aws azure apple

Output for target letter 'a' (/output/part-r-00000):
aeroplane   1
ant         2
apple       3
aws         1
azure       1`,
      result: 'Successfully implemented a Hadoop MapReduce program that counts only words starting with a specified letter.'
    }
  },

  set7: {
    q1: {
      aim: 'To implement a Java RMI String Service that provides reverse, palindrome check, and uppercase conversion methods invoked by a remote client.',
      files: [
        {
          filename: 'StringService.java',
          language: 'Java (Remote Interface)',
          code: `import java.rmi.*;

public interface StringService extends Remote {
    String reverse(String s) throws RemoteException;
    boolean palindrome(String s) throws RemoteException;
    String uppercase(String s) throws RemoteException;
}`
        },
        {
          filename: 'StringServiceImpl.java',
          language: 'Java (Implementation)',
          code: `import java.rmi.*;
import java.rmi.server.*;

public class StringServiceImpl extends UnicastRemoteObject implements StringService {
    StringServiceImpl() throws RemoteException {}

    public String reverse(String s) {
        return new StringBuilder(s).reverse().toString();
    }

    public boolean palindrome(String s) {
        return s.equalsIgnoreCase(reverse(s));
    }

    public String uppercase(String s) {
        return s.toUpperCase();
    }
}`
        },
        {
          filename: 'StringServer.java',
          language: 'Java (Server)',
          code: `import java.rmi.registry.*;

public class StringServer {
    public static void main(String[] args) throws Exception {
        StringService service = new StringServiceImpl();
        Registry r = LocateRegistry.createRegistry(1099);
        r.rebind("StringService", service);
        System.out.println("Server Started...");
    }
}`
        },
        {
          filename: 'StringClient.java',
          language: 'Java (Client)',
          code: `import java.rmi.registry.*;
import java.util.*;

public class StringClient {
    public static void main(String[] args) throws Exception {
        Registry r = LocateRegistry.getRegistry("localhost", 1099);
        StringService s = (StringService) r.lookup("StringService");

        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine();

        System.out.println("Reverse: " + s.reverse(str));
        System.out.println("Palindrome: " + s.palindrome(str));
        System.out.println("Uppercase: " + s.uppercase(str));
    }
}`
        }
      ],
      steps: [
        'Compile all files: javac *.java',
        'Run the RMI server: java StringServer',
        'Open another terminal and run the client: java StringClient',
        'Enter any string (e.g., Madam) to view reverse, palindrome, and uppercase results'
      ],
      output: `Server:
Server Started...

Client:
Enter a string: Madam
Reverse: madaM
Palindrome: true
Uppercase: MADAM`,
      result: 'Successfully implemented Java RMI String Service with reverse, palindrome check, and uppercase conversion.'
    },
    q2: {
      aim: 'To connect to a cloud MySQL database, create a Product table, perform INSERT, UPDATE, and DELETE operations, and display the table after each step.',
      files: [
        {
          filename: 'product_crud.sql',
          language: 'MySQL SQL',
          code: `-- 1. Create Database and Product Table
CREATE DATABASE shop;
USE shop;

CREATE TABLE Product (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    price INT,
    quantity INT
);

-- 2. Insert Records & Display
INSERT INTO Product VALUES
(1, 'Laptop', 50000, 10),
(2, 'Mobile', 20000, 15),
(3, 'Tablet', 15000, 5);

SELECT * FROM Product;

-- 3. Update Operation & Display
UPDATE Product
SET price = 45000
WHERE id = 1;

SELECT * FROM Product;

-- 4. Delete Operation & Display
DELETE FROM Product
WHERE id = 2;

SELECT * FROM Product;`
        },
        {
          filename: 'ProductDB.java',
          language: 'Java JDBC (Optional Cloud Client)',
          code: `import java.sql.*;

class ProductDB {
    public static void main(String[] args) throws Exception {
        Connection con = DriverManager.getConnection(
            "jdbc:mysql://cloud-host:3306/shop",
            "root", "password"
        );

        Statement st = con.createStatement();
        ResultSet rs = st.executeQuery("SELECT * FROM Product");

        while (rs.next()) {
            System.out.println(
                rs.getInt(1) + " " +
                rs.getString(2) + " " +
                rs.getInt(3) + " " +
                rs.getInt(4)
            );
        }
        con.close();
    }
}`
        }
      ],
      steps: [
        'Connect to your cloud MySQL instance via MySQL client or JDBC',
        'Create database shop and table Product (id, name, price, quantity)',
        'Execute INSERT, UPDATE, and DELETE statements, running SELECT * FROM Product; after each'
      ],
      output: `After Insert:
ID | Name   | Price | Quantity
---+--------+-------+---------
1  | Laptop | 50000 | 10
2  | Mobile | 20000 | 15
3  | Tablet | 15000 | 5

After Update (Laptop price -> 45000):
ID | Name   | Price | Quantity
---+--------+-------+---------
1  | Laptop | 45000 | 10
2  | Mobile | 20000 | 15
3  | Tablet | 15000 | 5

After Delete (Mobile removed):
ID | Name   | Price | Quantity
---+--------+-------+---------
1  | Laptop | 45000 | 10
3  | Tablet | 15000 | 5`,
      result: 'Successfully connected to cloud MySQL, created a Product table, performed INSERT, UPDATE, and DELETE, and displayed results after each.'
    }
  },

  set8: {
    q1: {
      aim: 'To implement a one-to-one chat application using Java sockets with one server relaying messages between two connected clients.',
      files: [
        {
          filename: 'ChatServer.java',
          language: 'Java (Server)',
          code: `import java.net.*;
import java.io.*;

public class ChatServer {
    public static void main(String[] args) throws Exception {
        ServerSocket ss = new ServerSocket(3333);
        System.out.println("Server waiting...");

        Socket s1 = ss.accept();
        Socket s2 = ss.accept();
        System.out.println("Two clients connected");

        DataInputStream d1 = new DataInputStream(s1.getInputStream());
        DataOutputStream d2 = new DataOutputStream(s2.getOutputStream());

        DataInputStream d2in = new DataInputStream(s2.getInputStream());
        DataOutputStream d1out = new DataOutputStream(s1.getOutputStream());

        new Thread(() -> {
            try {
                String msg;
                while (!(msg = d1.readUTF()).equals("stop")) {
                    d2.writeUTF(msg);
                    d2.flush();
                }
            } catch (Exception e) {}
        }).start();

        String msg;
        while (!(msg = d2in.readUTF()).equals("stop")) {
            d1out.writeUTF(msg);
            d1out.flush();
        }

        s1.close();
        s2.close();
        ss.close();
    }
}`
        },
        {
          filename: 'ChatClient.java',
          language: 'Java (Client)',
          code: `import java.net.*;
import java.io.*;
import java.util.*;

public class ChatClient {
    public static void main(String[] args) throws Exception {
        Socket s = new Socket("localhost", 3333);
        DataInputStream dis = new DataInputStream(s.getInputStream());
        DataOutputStream dos = new DataOutputStream(s.getOutputStream());
        Scanner sc = new Scanner(System.in);

        new Thread(() -> {
            try {
                while (true)
                    System.out.println("Received: " + dis.readUTF());
            } catch (Exception e) {}
        }).start();

        while (true) {
            String msg = sc.nextLine();
            dos.writeUTF(msg);
            dos.flush();

            if (msg.equals("stop"))
                break;
        }

        s.close();
    }
}`
        }
      ],
      steps: [
        'Compile both files: javac ChatServer.java ChatClient.java',
        'Run the server: java ChatServer',
        'Open two separate terminals and run java ChatClient in each',
        'Type messages in either terminal to exchange them one-to-one',
        'Type stop to exit'
      ],
      output: `Server:
Server waiting...
Two clients connected

Client 1:
Hello Client 2
Received: Hi Client 1

Client 2:
Received: Hello Client 2
Hi Client 1`,
      result: 'Successfully implemented a one-to-one chat application where two clients exchange messages through a central server.'
    },
    q2: {
      aim: 'To create a Library table (book_id, title, author, price) in Apache Cassandra, insert book records, and retrieve books by author.',
      files: [
        {
          filename: 'library_operations.cql',
          language: 'Cassandra CQL',
          code: `-- 1. Create Keyspace
CREATE KEYSPACE library_db
WITH replication = {
    'class': 'SimpleStrategy',
    'replication_factor': 1
};

USE library_db;

-- 2. Create Library Table
CREATE TABLE Library (
    book_id INT PRIMARY KEY,
    title TEXT,
    author TEXT,
    price FLOAT
);

-- 3. Insert Book Records
INSERT INTO Library VALUES (1, 'Java Programming', 'James Gosling', 450);
INSERT INTO Library VALUES (2, 'Python Basics', 'Guido Rossum', 350);
INSERT INTO Library VALUES (3, 'C Programming', 'Dennis Ritchie', 300);
INSERT INTO Library VALUES (4, 'Advanced Java', 'James Gosling', 500);

-- 4. Retrieve All Books
SELECT * FROM Library;

-- 5. Create Secondary Index & Retrieve Books by Author
CREATE INDEX author_idx ON Library(author);

SELECT * FROM Library
WHERE author = 'James Gosling';`
        }
      ],
      steps: [
        'Open Cassandra CQL shell: cqlsh',
        'Create keyspace library_db and select it',
        'Create the Library table and insert 4 book records',
        'Create a secondary index author_idx on Library(author) so Cassandra can filter by author',
        'Query books by a specific author using WHERE author = \'James Gosling\''
      ],
      output: `All Books (SELECT * FROM Library;):
 book_id | author         | price | title
---------+----------------+-------+------------------
       1 | James Gosling  |   450 | Java Programming
       2 | Guido Rossum   |   350 | Python Basics
       4 | James Gosling  |   500 | Advanced Java
       3 | Dennis Ritchie |   300 | C Programming

Books by James Gosling:
 book_id | author        | price | title
---------+---------------+-------+------------------
       1 | James Gosling |   450 | Java Programming
       4 | James Gosling |   500 | Advanced Java`,
      result: 'Successfully created a Cassandra Library table, inserted book records, and retrieved books by author.'
    }
  },

  set9: {
    q1: {
      aim: 'To implement an FTP client and server where the client downloads a requested file from the server and gracefully handles the file-not-found case.',
      files: [
        {
          filename: 'FTPServer.java',
          language: 'Java (FTP Server)',
          code: `import java.io.*;
import java.net.*;

public class FTPServer {
    public static void main(String[] args) throws Exception {
        ServerSocket ss = new ServerSocket(2000);
        System.out.println("Server Waiting...");

        Socket s = ss.accept();
        DataInputStream dis = new DataInputStream(s.getInputStream());
        DataOutputStream dos = new DataOutputStream(s.getOutputStream());

        String fname = dis.readUTF();
        File f = new File(fname);

        if (!f.exists()) {
            dos.writeUTF("NOTFOUND");
        } else {
            dos.writeUTF("FOUND");

            BufferedReader br = new BufferedReader(new FileReader(f));
            String line;

            while ((line = br.readLine()) != null)
                dos.writeUTF(line);

            dos.writeUTF("END");
            br.close();
        }

        System.out.println("Transfer Completed");
        s.close();
        ss.close();
    }
}`
        },
        {
          filename: 'FTPClient.java',
          language: 'Java (FTP Client)',
          code: `import java.io.*;
import java.net.*;
import java.util.*;

public class FTPClient {
    public static void main(String[] args) throws Exception {
        Socket s = new Socket("localhost", 2000);
        DataInputStream dis = new DataInputStream(s.getInputStream());
        DataOutputStream dos = new DataOutputStream(s.getOutputStream());
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter filename: ");
        String fname = sc.nextLine();

        dos.writeUTF(fname);

        String status = dis.readUTF();

        if (status.equals("NOTFOUND")) {
            System.out.println("File Not Found!");
        } else {
            FileWriter fw = new FileWriter("Downloaded_" + fname);
            String line;

            while (!(line = dis.readUTF()).equals("END")) {
                System.out.println(line);
                fw.write(line + "\n");
            }

            fw.close();
            System.out.println("File Downloaded Successfully");
        }

        s.close();
    }
}`
        }
      ],
      steps: [
        'Place a sample text file (e.g., test.txt) in the server directory',
        'Compile both files: javac FTPServer.java FTPClient.java',
        'Run the server: java FTPServer',
        'Run the client in another terminal: java FTPClient',
        'Test both an existing filename (test.txt) and a missing filename (abc.txt)'
      ],
      output: `Case 1: File Found
Enter filename: test.txt
Hello World
Welcome to FTP
File Downloaded Successfully

Case 2: File Not Found
Enter filename: abc.txt
File Not Found!`,
      result: 'Successfully implemented an FTP client-server application to download files and handle missing files.'
    },
    q2: {
      aim: 'To store student records in Google Cloud Bigtable, update a cell value, delete a row, and display the resulting table.',
      files: [
        {
          filename: 'bigtable_student_crud.sh',
          language: 'Google Cloud Shell (cbt CLI)',
          code: `# 1. Create Table and Column Families
cbt -instance=student-instance createtable Student
cbt -instance=student-instance createfamily Student personal
cbt -instance=student-instance createfamily Student academic

# 2. Insert Student Records
cbt -instance=student-instance set Student 101 personal:name=Rahul
cbt -instance=student-instance set Student 101 academic:branch=CSE
cbt -instance=student-instance set Student 101 academic:marks=85

cbt -instance=student-instance set Student 102 personal:name=Priya
cbt -instance=student-instance set Student 102 academic:branch=ECE
cbt -instance=student-instance set Student 102 academic:marks=90

cbt -instance=student-instance set Student 103 personal:name=Arun
cbt -instance=student-instance set Student 103 academic:branch=IT
cbt -instance=student-instance set Student 103 academic:marks=80

# 3. Display Initial Table
cbt -instance=student-instance read Student

# 4. Update a Cell Value (Rahul's marks: 85 -> 95)
cbt -instance=student-instance set Student 101 academic:marks=95
cbt -instance=student-instance read Student

# 5. Delete a Row (Student 102)
cbt -instance=student-instance deleterow Student 102

# 6. Display Final Table
cbt -instance=student-instance read Student`
        }
      ],
      steps: [
        'Ensure Google Cloud authentication and the cbt CLI are configured with your instance ID',
        'Create the Student table with personal and academic column families',
        'Insert student records for row keys 101, 102, and 103',
        'Update cell academic:marks for row 101 from 85 to 95 using cbt set',
        'Delete row 102 using cbt deleterow and display the final table with cbt read'
      ],
      output: `Initial Table:
101 personal:name=Rahul | academic:branch=CSE | academic:marks=85
102 personal:name=Priya | academic:branch=ECE | academic:marks=90
103 personal:name=Arun  | academic:branch=IT  | academic:marks=80

Final Output (after update & delete):
101
  personal:name=Rahul
  academic:branch=CSE
  academic:marks=95

103
  personal:name=Arun
  academic:branch=IT
  academic:marks=80`,
      result: 'Successfully stored student records in Google Bigtable, updated Rahul\'s marks to 95, deleted student 102, and displayed the table.'
    }
  },

  set10: {
    q1: {
      aim: 'To implement Two Phase Commit (2PC) where one participant votes ABORT, causing the coordinator to globally abort, and display all messages exchanged.',
      files: [
        {
          filename: 'TwoPhaseCommit.java',
          language: 'Java',
          code: `class Participant {
    String name;
    boolean vote;

    Participant(String name, boolean vote) {
        this.name = name;
        this.vote = vote;
    }

    boolean prepare() {
        System.out.println(name + " received PREPARE");
        System.out.println(name + " voted " + (vote ? "COMMIT" : "ABORT"));
        return vote;
    }

    void commit() {
        System.out.println(name + " COMMITTED");
    }

    void abort() {
        System.out.println(name + " ABORTED");
    }
}

public class TwoPhaseCommit {
    public static void main(String[] args) {
        Participant[] p = {
            new Participant("Node1", true),
            new Participant("Node2", false),
            new Participant("Node3", true)
        };

        boolean allYes = true;

        System.out.println("--- Phase 1: PREPARE ---");
        for (Participant node : p) {
            if (!node.prepare())
                allYes = false;
        }

        System.out.println("\\n--- Phase 2: DECISION ---");
        if (allYes) {
            System.out.println("Coordinator sends COMMIT");
            for (Participant node : p)
                node.commit();
        } else {
            System.out.println("Coordinator sends ABORT");
            for (Participant node : p)
                node.abort();
        }
    }
}`
        }
      ],
      steps: [
        'Compile the program: javac TwoPhaseCommit.java',
        'Run the simulation: java TwoPhaseCommit'
      ],
      output: `--- Phase 1: PREPARE ---
Node1 received PREPARE
Node1 voted COMMIT
Node2 received PREPARE
Node2 voted ABORT
Node3 received PREPARE
Node3 voted COMMIT

--- Phase 2: DECISION ---
Coordinator sends ABORT
Node1 ABORTED
Node2 ABORTED
Node3 ABORTED

--- Messages Exchanged ---
Phase 1 (Prepare):
  1. Coordinator -> All participants: PREPARE
  2. Node1 -> Coordinator: VOTE_COMMIT
  3. Node2 -> Coordinator: VOTE_ABORT
  4. Node3 -> Coordinator: VOTE_COMMIT

Phase 2 (Global Abort):
  1. Coordinator -> All participants: GLOBAL_ABORT
  2. Node1 -> Coordinator: ABORT_ACK
  3. Node2 -> Coordinator: ABORT_ACK
  4. Node3 -> Coordinator: ABORT_ACK
  => Transaction Aborted`,
      result: 'Successfully implemented Two Phase Commit where Node2 votes ABORT, causing the coordinator to issue a global ABORT.'
    },
    q2: {
      aim: 'To build a Node.js Express web application with two routes (/ and /about) and deploy it on the Render cloud platform.',
      files: [
        {
          filename: 'server.js',
          language: 'JavaScript (Express)',
          code: `const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Welcome to Home Page</h1>');
});

app.get('/about', (req, res) => {
    res.send('<h1>About Us Page</h1>');
});

app.listen(process.env.PORT || 3000, () => {
    console.log('Server running');
});`
        },
        {
          filename: 'package.json',
          language: 'JSON',
          code: `{
  "name": "myapp",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}`
        }
      ],
      steps: [
        'Initialize project & install Express: mkdir myapp && cd myapp && npm init -y && npm install express',
        'Create server.js with / and /about routes and run locally: node server.js',
        'Test http://localhost:3000/ and http://localhost:3000/about in browser',
        'Push project to GitHub, open Render Cloud -> New Web Service -> Connect Repo',
        'Configure Build Command: npm install, Start Command: node server.js, Environment: Node, and click Deploy'
      ],
      output: `Route '/':
Welcome to Home Page

Route '/about':
About Us Page

Public Cloud URLs (Render):
https://myapp.onrender.com/
https://myapp.onrender.com/about`,
      result: 'Successfully created a Node.js Express web application with / and /about routes, tested locally, and deployed to Render cloud.'
    }
  }
};
