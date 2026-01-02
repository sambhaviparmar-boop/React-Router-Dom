import React from 'react'

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-gray-800">

      {/* Heading */}
      <h2 className="text-6xl font-semibold mb-6">
        Get In Touch
      </h2>

      {/* Description */}
      <p className="text-lg mb-8">
        I’m open to learning opportunities, internships, and collaborations.
        Feel free to connect with me!
      </p>

      {/* Contact Details */}
      <div className="space-y-4 text-lg">

        <p>
          📧 <span className="font-medium">Email:</span>
          <a
            href="mailto:sambhaviparmar@gmail.com"
            className="text-blue-600 ml-2 hover:underline"
          >
            sambhaviparmar@gmail.com
          </a>
        </p>

        <p>
          💼 <span className="font-medium">LinkedIn:</span>
          <a
            href="https://www.linkedin.com/in/your-linkedin-id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 ml-2 hover:underline"
          >
            Visit Profile
          </a>
        </p>

        <p>
          💻 <span className="font-medium">GitHub:</span>
          <a
            href="https://github.com/your-github-username"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 ml-2 hover:underline"
          >
            Visit GitHub
          </a>
        </p>

      </div>
    </div>
  )
}

export default Contact