import { UserStar } from 'lucide-react';
import { FormatMoneyText, formatter, projectList } from '../constants';
import Carousel from './Carousel';

const ProjectSection = () => {
  return (
    <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wide">
            Các {" "}
            <span className="bg-gradient-to-r from-yellow-500 to-orange-800 text-transparent bg-clip-text">
                dự án
            </span> mới
        </h2>
        <div className="flex flex-wrap">
            {projectList.map((project, index) => (
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2 hover:bg-gradient-to-r from-yellow-500 to-orange-800 rounded-xl">
                    <div className="p-10 border rounded-xl border-neutral-700">
                        <h1 className="text-1xl mb-8">
                            {project.title.length > 40 ?  project.title.substring(0, Math.min(40,project.title.length)) + "..." : project.title}
                        </h1>
                        <Carousel listImg={project.img}/>
                        <p className="pt-6">
                            Tổng gói thầu:{" "}
                            {FormatMoneyText(project.price)}
                        </p>
                        <p className="flex space-x-2 pt-6">
                            <UserStar/>:
                            {" "}
                            {project.rate}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default ProjectSection
