import CourseOverview from "./Home/CourseOverview"
import Header from "./Home/Header"
import InstructorSection from "./Home/InstructorSection"
import WhatYouWillLearn from "./Home/WhatYouWillLearn"
import WhoShouldAttend from "./Home/WhoShouldAttend"
import CourseTakeaways from "./Home/CourseTakeaways"

function App() {
  return (
    <>
    <Header />
    <CourseOverview />
    <WhatYouWillLearn />
    <InstructorSection />
    <WhoShouldAttend ></WhoShouldAttend>
    <CourseTakeaways />
    </>
  )
}

export default App
