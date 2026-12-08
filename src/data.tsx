/// <reference types="vite/client" />
import { ReactElement } from "react";

type ResumeBlock = { title: string; content: ReactElement };

const contacts: Array<{ label: string; value: string; href: string }> = [
  {
    label: "Email",
    value: "nicklatkovich@gmail.com",
    href: "mailto:nicklatkovich@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/nicklatkovich",
    href: "https://github.com/nicklatkovich",
  },
  {
    label: "Telegram",
    value: "@nicklatkovich",
    href: "https://t.me/nicklatkovich",
  },
];

const resume = {
  name: "Nikita Latkovich",
  position: "Senior Full-Stack Engineer",
  keySkills: "Node.js | TypeScript | Blockchain | Solidity",
  photo: `${import.meta.env.BASE_URL}photo.jpg`,
  contacts,
};

const section1: ResumeBlock[] = [
  {
    title: "Professional Summary",
    content: (
      <>
        <p>
          Software Engineer with 9+ years of professional experience in software
          development. Currently specializing in backend engineering with
          Node.js and TypeScript, with a strong background in blockchain
          technologies and smart contract development.
        </p>
        <p>
          Experienced in designing and developing backend services, REST APIs,
          real-time applications, distributed systems, and blockchain
          integrations.
        </p>
        <p>
          Strong background in EVM-compatible blockchains, Solidity smart
          contracts, DeFi protocols, transaction processing, blockchain
          indexing, and on-chain data analysis.
        </p>
        <p>
          Additional experience in frontend development, Python, C# and Unity.
        </p>
      </>
    ),
  },
  {
    title: "Professional Experience",
    content: (
      <>
        <div className="entry">
          <div className="entry__heading">
            <h3>Node.JS & Solidity Full-Stack Engineer</h3>
            <span>December 2017 - December 2026 (9 years)</span>
          </div>
          <div className="entry__subtitle">PixelPlex</div>
          <ul>
            <li>
              Worked on projects across multiple domains, including E-commerce,
              Healthcare, Blockchain, and FinTech.
            </li>
            <li>
              Developed software solutions across backend, frontend, and
              blockchain technologies.
            </li>
            <li>
              Worked both independently and as part of cross-functional
              development teams of up to 15 members.
            </li>
            <li>
              Participated in the full software development lifecycle, from
              implementation to testing and delivery.
            </li>
          </ul>
        </div>
        <div className="entry">
          <div className="entry__heading">
            <h3>ActionScript 3.0 Developer</h3>
            <span>April 2016 - September 2016 (6 months)</span>
          </div>
          <div className="entry__subtitle">Belka Technologies</div>
          <ul>
            <li>
              Maintained existing products, investigated issues, and implemented
              bug fixes.
            </li>
            <li>
              Introduced automated testing for non-native mobile applications.
            </li>
          </ul>
        </div>
      </>
    ),
  },
  {
    title: "Backend Development",
    content: (
      <>
        <div className="entry">
          {/* <div className="entry__heading">
            <h3></h3>
          </div> */}
          <ul>
            <li>
              <b>Languages & Runtime:</b> Node.js, TypeScript, JavaScript.
            </li>
            <li>
              <b>Frameworks:</b> NestJS.
            </li>
            <li>
              <b>API Development:</b> REST API, WebSockets, Socket.IO, gRPC,
              Protocol Buffers.
            </li>
            <li>
              <b>API Design:</b> API versioning, API architecture.
            </li>
            <li>
              <b>Asynchronous Programming:</b> Event Loop, Microtasks,
              Macrotasks, asynchronous processing.
            </li>
            <li>
              <b>Node.js Internals:</b> Streams, Backpressure, Worker Threads,
              Child Processes.
            </li>
            <li>
              <b>Architecture:</b> Microservices, Modular Monolith, Event-Driven
              Architecture.
            </li>
            <li>
              <b>Design Patterns:</b> Dependency Injection, Repository, Factory,
              Strategy.
            </li>
            <li>
              <b>Distributed Systems:</b> Message queues, asynchronous
              communication, distributed transactions, idempotency, retry
              mechanisms, dead-letter queues, concurrency control, race
              conditions.
            </li>
            <li>
              <b>Databases:</b> PostgreSQL, MongoDB, Redis.
            </li>
            <li>
              <b>Message Brokers:</b> RabbitMQ, Apache Kafka.
            </li>
            <li>
              <b>ORM / ODM:</b> TypeORM, Mongoose.
            </li>
            <li>
              <b>Performance:</b> CPU profiling, memory management, Garbage
              Collection, memory leak detection, performance optimization.
            </li>
            <li>
              <b>Security:</b> JWT, OAuth2, authentication, rate limiting, CORS.
            </li>
            <li>
              <b>Package Management:</b> npm, pnpm, Yarn.
            </li>
          </ul>
        </div>

        <div className="entry">
          <div className="entry__heading">
            <h3>Database Engineering</h3>
          </div>
          <ul>
            <li>
              <b>PostgreSQL:</b> Complex SQL queries, indexing, transactions,
              isolation levels, query optimization, execution plans.
            </li>
            <li>
              <b>MongoDB:</b> Aggregation Pipeline, indexing, Replica Sets.
            </li>
            <li>
              <b>Redis:</b> Caching, Pub/Sub, Streams.
            </li>
            <li>Database replication and partitioning.</li>
            <li>Database integration and asynchronous data processing.</li>
          </ul>
        </div>

        <div className="entry">
          <div className="entry__heading">
            <h3>Infrastructure & DevOps</h3>
          </div>
          <ul>
            <li>
              <b>Containerization:</b> Docker, Docker Compose.
            </li>
            <li>
              <b>Orchestration:</b> Kubernetes.
            </li>
            <li>
              <b>Operating Systems:</b> Linux administration.
            </li>
            <li>
              <b>Web Servers & Process Management:</b> Nginx, PM2.
            </li>
            <li>
              <b>CI/CD:</b> GitHub Actions, GitLab CI, Jenkins.
            </li>
            <li>
              <b>Cloud Platforms:</b> AWS, Azure.
            </li>
            <li>
              <b>Monitoring & Observability:</b> Prometheus, Grafana.
            </li>
            <li>Logging, metrics, distributed tracing.</li>
            <li>Horizontal scaling and infrastructure optimization.</li>
          </ul>
        </div>

        <div className="entry">
          <div className="entry__heading">
            <h3>Testing & Quality Assurance</h3>
          </div>
          <div>
            Jest, Mocha, Chai - automated testing of backend services and smart
            contracts.
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Additional Information",
    content: (
      <div className="entry">
        <ul>
          <li>
            <b>Version Control</b>: Git, GitHub, GitLab.
          </li>
          <li>
            <b>Operating Systems</b>: Linux
          </li>
          <li>
            <b>Development Tools</b>: VS Code, WebStorm, IntelliJ IDEA.
          </li>
          <li>
            <b>Technical Interviewing</b>: Extensive experience conducting
            technical interviews and evaluating candidates for
            JavaScript/TypeScript, Python, Solidity, and C++ developer
            positions.
          </li>
          <li>
            <b>Hackathons</b>: Participation in hackathons and collaborative
            development of technical projects.
          </li>
          <li>
            <b>Meetups & Community</b>: Speaking at technical meetups, sharing
            knowledge and discussing engineering topics.
          </li>
          <li>
            <b>Mentoring & Knowledge Sharing</b>: Mentoring developers,
            providing technical guidance, and supporting professional
            development and onboarding.
          </li>
          <li>
            <b>Side Projects</b>:
            <ul style={{ marginTop: 0 }}>
              <li>
                Game Development (Unity): math-/logic-based games with over
                30000 downloads.
              </li>
              <li>
                Web platform for the local Magic: The Gathering community,
                featuring game statistics and match history: [
                <a
                  href="https://nicklatkovich.github.io/aw-mtg/#/recent-events"
                  target="_blank"
                  rel="noreferrer"
                >
                  nicklatkovich.github.io/aw-mtg
                </a>
                ].
              </li>
            </ul>
          </li>
        </ul>
      </div>
    ),
  },
];

const section2 = [
  {
    title: "Blockchain Development",
    content: (
      <>
        <div className="entry">
          <ul>
            <li>
              <b>Networks:</b> Ethereum, Bitcoin and other EVM- and UTXO-based
              blockchains.
            </li>
            <li>
              <b>Web3 Libraries:</b> ethers.js, web3.js, Viem.
            </li>
            <li>
              <b>Development Frameworks:</b> Foundry, Hardhat, Truffle.
            </li>
            <li>
              <b>Libraries & Standards:</b> OpenZeppelin, ERC standards.
            </li>
            <li>
              <b>DeFi:</b> Uniswap V2/V3, decentralized exchanges, staking
              protocols, auctions, token systems.
            </li>
            <li>
              <b>Infrastructure:</b> Blockchain indexing, smart contract event
              processing, transaction tracing, backend integration with
              blockchain networks.
            </li>
            <li>
              <b>Layer 2:</b> L2 solutions and cross-chain bridges.
            </li>
          </ul>
        </div>
        <div className="entry">
          <div className="entry__heading">
            <h3>Blockchain Backend Engineering</h3>
          </div>
          <ul>
            <li>Custom blockchain indexers.</li>
            <li>Blockchain event monitoring and processing.</li>
            <li>Blockchain reorganization (reorg) handling.</li>
            <li>Mempool monitoring.</li>
            <li>Transaction lifecycle management.</li>
            <li>Nonce management.</li>
            <li>Gas estimation and fee management.</li>
            <li>Multichain application architecture.</li>
            <li>RPC infrastructure and provider integration.</li>
            <li>On-chain data extraction and analysis.</li>
          </ul>
        </div>
        <div className="entry">
          <div className="entry__heading">
            <h3>Solidity & Smart Contract Engineering</h3>
          </div>
          <div style={{ breakAfter: "avoid", breakInside: "avoid" }}>
            Extensive experience designing, developing, testing, and maintaining
            smart contracts. Typical project domains:
          </div>
          <ul>
            <li>ICO and token sale platforms.</li>
            <li>Fungible and non-fungible tokens.</li>

            <li>Staking, auction and reward distribution systems.</li>
            {/* <li>Staking and reward distribution systems.</li>
            <li>Auction mechanisms.</li> */}

            <li>On-chain exchanges and DeFi protocols.</li>
          </ul>
          <h4 style={{ marginBottom: 0 }}>Technical expertise:</h4>
          <ul style={{ marginTop: 0 }}>
            <li>
              EVM bytecode analysis and low-level smart contract development.
            </li>
            <li>WebAssembly (WASM) code analysis and development.</li>
            <li>
              <b>Token Standards:</b> ERC-20, ERC-721, ERC-1155, ERC-404.
            </li>
            <li>
              <b>Proxy Patterns:</b> ERC-1167, ERC-1967, ERC-1822.
            </li>
            <li>
              <b>Account Abstraction & Wallet Standards:</b> ERC-1271, ERC-165,
              ERC-4337, ERC-7702.
            </li>
            <li>
              <b>Permits & Approvals:</b> ERC-2612.
            </li>
            <li>Smart contract architecture and design patterns.</li>
            <li>
              Smart contract testing and automated testing infrastructure.
            </li>
            <li>Gas optimization.</li>
          </ul>
        </div>
      </>
    ),
  },
  {
    title: "Frontend Development",
    content: (
      <div className="entry">
        <ul>
          <li>
            <b>Frameworks & Libraries:</b> React (Class Components, Functional
            Components, Hooks), Redux, Router.
          </li>
          <li>
            <b>Styling:</b> CSS, SCSS.
          </li>
          <li>
            <b>Build Tools:</b> Vite, react-scripts.
          </li>
          <li>
            <b>Graphics:</b> Three.js, WebGL.
          </li>
          <li>
            <b>Other:</b> Browser Extensions, DApps.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: "Python",
    content: (
      <div className="entry">
        <ul>
          <li>
            <b>Core:</b> asyncio, threading, multiprocessing.
          </li>
          <li>
            <b>Frameworks / Libraries:</b> FastAPI, Django, Flask, NumPy.
          </li>
          <li>
            <b>Databases:</b> asyncpg, SQLAlchemy, PyMongo.
          </li>
          <li>
            <b>Other:</b> WebSockets, pip.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: "C# / .NET / Game Development",
    content: (
      <div className="entry">
        <ul>
          <li>Object-Oriented Programming (OOP).</li>
          {/* <li>SOLID principles.</li> */}
          <li>LINQ.</li>
          <li>Async/Await.</li>
          {/* <li>ASP.NET.</li> */}
          <li>WebSockets.</li>
          <li>Unity.</li>
          <li>GLSL shaders.</li>
        </ul>
      </div>
    ),
  },
  {
    title: "Languages",
    content: (
      <div className="entry">
        <ul className="language-list">
          <li>
            <span>English</span>
            <span>Intermediate / B1</span>
          </li>
          <li>
            <span>Russian</span>
            <span>Native</span>
          </li>
        </ul>
      </div>
    ),
  },
  // // TAGS EXAMPLE
  // {
  //   title: "Technical skills",
  //   content: (
  //     <>
  //       <div className="skill-group">
  //         <h3>Frontend</h3>
  //         <div className="tags">
  //           {["JavaScript", "TypeScript", "React", "HTML5", "CSS3", "SCSS"].map(
  //             (skill) => (
  //               <span key={skill}>{skill}</span>
  //             ),
  //           )}
  //         </div>
  //       </div>
  //     </>
  //   ),
  // },
  // // LINKS EXAMPLE
  // {
  //   title: "Projects",
  //   content: (
  //     <div className="entry">
  //       <h3>Personal Dashboard</h3>
  //       <div className="entry__subtitle">React · TypeScript · SCSS</div>
  //       <p>
  //         A responsive dashboard application with data visualization, reusable
  //         components and customizable layouts.
  //       </p>
  //       <a href="https://github.com/" target="_blank" rel="noreferrer">
  //         View project ↗
  //       </a>
  //     </div>
  //   ),
  // },
];

const data = { resume, section1, section2 };
export default data;
