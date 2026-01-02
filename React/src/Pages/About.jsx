import React from 'react'

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-gray-800">

      
      <h2 className="text-5xl font-semibold mb-6">
        About Me
      </h2>

      
      <p className="text-lg leading-relaxed mb-6">
        I am a frontend developer currently learning React.js and modern web
        development. I enjoy creating user-friendly and visually appealing web
        interfaces. I am continuously improving my skills by building projects
        and exploring new technologies.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        I believe in learning by doing and I am always excited to work on new
        ideas that help me grow as a developer.
      </p>

      
      <h3 className="text-5xl font-semibold mb-4">
        Skills
      </h3>

      <ul className="list-disc list-inside text-lg space-y-2">
        <li>HTML5 & CSS3</li>
        <li>JavaScript (ES6)</li>
        <li>React.js</li>
        <li>React Router</li>
        <li>Tailwind CSS</li>
        <li>Git & GitHub</li>
      </ul>

    </div>
  )
}

export default About