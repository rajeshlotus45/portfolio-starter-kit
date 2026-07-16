import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Rajesh Kumar
      </h1>
      <p className="mb-4">
        {`Mid-level Full Stack Developer with 5+ years of experience building secure,
        scalable, and high-performance web applications for banking and financial services.`}
      </p>
      <p className="mb-4">
        {`Proficient in front-end technologies including React, Angular, TypeScript, HTML5,
        and CSS3, with expertise in developing intuitive and responsive user interfaces.
        Strong back-end experience using Java, Spring Boot, Node.js, RESTful APIs, and
        microservices architecture, with exposure to cloud-native development.`}
      </p>
      <p className="mb-4">
        {`Experienced in designing and optimizing SQL and NoSQL databases, implementing
        CI/CD pipelines, containerization with Docker, and orchestration using Kubernetes.
        Passionate about developing fintech solutions that improve customer experience
        while adhering to security, regulatory, and compliance requirements.`}
      </p>
      <p className="mb-4">
        {`Currently expanding expertise in cloud platforms (AWS, Azure), AI-assisted software
        development, DevSecOps, and event-driven architectures to prepare for senior
        engineering roles.`}
      </p>
      <p className="mb-4">
        {`Outside of work, I enjoy mentoring junior developers, participating in hackathons,
        sharing knowledge through technical blogs, and solving algorithmic programming
        challenges. I also have a keen interest in financial markets, technology innovation,
        hiking, and fitness.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
