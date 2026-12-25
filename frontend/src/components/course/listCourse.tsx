import Link from 'next/link'

type CourseItemProps = {
    course: Courses
    currentPath: string
}

export default function ListCourse({ course, currentPath }: CourseItemProps) {
    const currentCourse = currentPath.includes('/course/') ? currentPath.split('/course/')[1].split('/')[0] : ''
    const current = currentCourse === course.code

    return (
        <Link
            href={`/course/${course.code}`}
            className={`
                flex flex-row px-4 py-3 rounded-xl transition-all duration-200 gap-3 items-center group
                ${
                    current
                        ? `relative bg-login-800 text-login-50 pl-5 shadow-md
                           before:absolute before:inset-y-0 before:left-0 before:w-3
                           before:rounded-l-xl before:border-l-4 before:border-l-login`
                        : 'text-login-300 hover:bg-login-800/50 hover:text-login-100'
                }
            `}
        >
            <span className='font-medium text-sm flex-1 truncate'>{course.code}</span>
        </Link>
    )
}
