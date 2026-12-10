//de-structured

const course = {
    coursename : "js in hindi",
    price : "99",
    courseInstructor : "hitesh"
}
//course.courseInstructor
/*const {courseInstructor : instructor} = course
console.log(instructor)*/
const {courseInstructor} = course
console.log(courseInstructor)
//this is de-structured below
const navbar = ({company}) => {

}
navbar(company = "hitesh")

//APIs -- apna kam kisi or k srr p dal dena
//data mile ga apis ka jason or array k formate m




