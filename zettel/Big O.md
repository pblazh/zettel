2022-08-0414:53
tags: #CS #coding-interview

# Big O
Main values for the Big O

![Big O](../files/big-o-chart.png)

### O(log n)
If problem is halved on each iteration as the binary search, the Big O is usually O(log n)

### Loops
```Java
void some(a int[]){
	for(int i = 0; i < a.length; i++){
		do(a[i])
	}
}
```
An action **do** is performed on each element of an array. So Big O is equal ==O(n)==

```Java
void some(a int[]){
	for(int i = 0; i < a.length; i++){
		for(int j = 0; j < a.length; j++){
			do(a[i] + a[j])
		}
	}
}
```
The inner loop has a complexity of ==O(n)== and it is performed for an each iteration of an outer loop which is ==n== times. So the Big O is O(n * n) which is ==O(n ^ 2)== 

```Java
void some(a int[], b int[]){
	for(int i = 0; i < a.length; i++){
		for(int j = 0; j < b.length; j++){
			do(a[i] + b[j])
		}
	}
}
```
Here arrays are different so it is ==O( n * m )==
### Trees
```Java
int fib(int n) {
	if(n <= 0) return 0;
	if(n == 1) return 1;
	return fib(n-1) + fib(n-2)
}
```
It actually builds a binary tree of calls. The big O for a tree is usually is O(`branches` ^ n) 
So for this it is equal ==O(2 ^ n)==

### Amortised time
**What is big O for insertion into an ArrayList?**
- One insertion is O(1)
- After N insertions where is a resize which is O(N)
The total is O(1) because you can see it as on insertion is O(1) of insertion itself + O(1) of a future resize so total is O(1 + 1) which = ==O(1)==