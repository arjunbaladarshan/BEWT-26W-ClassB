function circle(radius) {
  const ans = Math.PI * radius * radius;
  console.log("Area of a circle = ", ans);
}
function square(length) {
  const ans = length * length;
  console.log("Area of a sqaure = ", ans);
}
function rectangle(l, w) {
  const ans = l * w;
  console.log("Area of Rectangle = ", ans);
}

module.exports = { circle, square, rectangle };
