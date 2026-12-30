let pink= [225, 147, 173];
let brown=[139, 90, 92];
let white=[241, 240, 233];
let waffle=[154, 114, 96];
function setup() {
  createCanvas(800, 800,WEBGL)
  angleMode(DEGREES);
  background(0);
  orbitControl();

}
function draw() {
  orbitControl();
  clear();
  background(0);
  push();
  translate(0,-200);
  fill(pink);
  sphere(100);
  translate(0,100);
  fill(brown);  
  sphere(100);
  translate(0,100);
  fill(white);  
  sphere(100);
  translate(0,200);
  fill(waffle);
  cone(90,300,20);
  let axis = [0, 1, 0];
  rotate(50, axis);
  cone(90,300,20);
  pop();
  
  push();
  translate(40,-300)
  axis=[1,1,0]
  rotate(-45, axis);
  fill(brown);
  box(50,50,120);
  pop();


}

