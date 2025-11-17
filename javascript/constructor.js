function Student(t1,t2,t3)
{
    this.rollno=t1
    this.name=t2
    this.marks=t3
}
var st1=new Student(101,'Saad',500)
var st2=new Student(102,'Sameer',600)
var st3=st1
console.log(st1.name+"\t"+st1.rollno+"\t"+st1.marks)
console.log(st2.name+"\t"+st2.rollno+"\t"+st2.marks)
console.log(st3.name+"\t"+st3.rollno+"\t"+st3.marks)