//----------js execution context------------------//
//execution context is an environment where the js code is executed
//every execution context has two phases :

//1.creation phase-> memory is allocated for variables and functions
//2.memory execution phase-> code is executed line by line

//in creation phase two things happen
//types of execution context
//1.global execution context
//2.function execution context
//3.eval function execution context
//{}->global execution context
//{a:10}->function execution context
//{b:20}->function execution context
// global execution context for the browser is window object
// global execution context for node js is global object
// console.log(this)->browser->window object


/*
steps to create execution context
1. creation of global object
2. creation of 'this' keyword
3. creation of outer environment reference
4. creation of variable object  

--------------------------------------------------------------------
1.global executiion phase
--------------------------------------------------------------------
1. creation of global object->in browser window object is created
2. creation of 'this' keyword->in browser this keyword points to window object
3. creation of outer environment reference->in global execution context outer environment reference is null
4. creation of variable object->in variable object function and variables are stored    
--------------------------------------------------------------------
2.function execution phase
--------------------------------------------------------------------
1. creation of global object->in function execution context global object is not created      
2. creation of 'this' keyword->in function execution context this keyword points to global object(window in browser)
3. creation of outer environment reference->in function execution context outer environment reference is created
4. creation of variable object->in variable object function and variables are stored
--------------------------------------------------------------------
3.eval function execution phase
--------------------------------------------------------------------
1. creation of global object->in eval function execution context global object is not created
2. creation of 'this' keyword->in eval function execution context this keyword points to global object(window in browser)
3. creation of outer environment reference->in eval function execution context outer environment reference is created
4. creation of variable object->in variable object function and variables are stored
--------------------------------------------------------------------
*/
//--------------------function with objects----------------------------------
// whenever  a outer environment reference is created a scope chain is also created
// and it is deleted when the function execution context is deleted
//scope chain is used to resolve the variable
//lexical environment is also created when the function execution context is created

//--------------------call stack------------------
//it is also known as execution stack
//it is a stack data structure which follows LIFO(Last In First Out) principle
//it is used to keep track of the execution context
//when a function is called a new execution context is created and pushed to the call stack
//when the function execution is completed the execution context is popped from the call stack  