import CourseOverview from "./Home/CourseOverview"
import Header from "./Home/Header"
import InstructorSection from "./Home/InstructorSection"
import WhatYouWillLearn from "./Home/WhatYouWillLearn"
import WhoShouldAttend from "./Home/WhoShouldAttend"
import CourseTakeaways from "./Home/CourseTakeaways"
import BenifitesOfTheCourse from "./Home/BenifitesOfTheCourse"
import FrequentlyAskQuestion from "./Home/frequentlyAskQuestion"

function App() {
  return (
    <>
    <Header />
    <CourseOverview />
    <WhatYouWillLearn />
    <InstructorSection />
    <WhoShouldAttend ></WhoShouldAttend>
    <CourseTakeaways />
    <BenifitesOfTheCourse></BenifitesOfTheCourse>
    <FrequentlyAskQuestion></FrequentlyAskQuestion>
    </>
  )
}

export default App
