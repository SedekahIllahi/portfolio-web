import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "tanisync",
    title: "TaniSync",
    description:
      "A web-based agricultural information system designed to improve transparency across the local farming ecosystem through centralized harvest reporting and commodity price management.",
    overview:
      "TaniSync is a web-based agricultural information system designed to improve transparency across the local farming ecosystem. The platform enables farmers to report harvest data while allowing administrators to monitor commodity prices, verify harvest submissions, and generate reports that support agricultural planning and food security initiatives.\n\nBuilt with Laravel, the system centralizes agricultural data into a single platform, reducing manual record-keeping and improving access to timely market information.",
    problem:
      "Agricultural data is often fragmented across different stakeholders, making it difficult to monitor harvest production and track daily commodity prices. Farmers, cooperatives, and local administrators frequently rely on manual reporting processes that are inefficient, error-prone, and lack transparency.\n\nWithout centralized data, generating accurate reports for agricultural planning and monitoring food supply becomes significantly more challenging.",
    solution:
      "TaniSync provides a centralized platform where farmers can digitally submit harvest reports while administrators manage commodity information, update daily market prices, and verify submitted data. By consolidating these workflows into a single application, the system improves data accuracy, streamlines administrative processes, and provides better visibility into local agricultural activities.",
    features: [
      "Role-based access control for Superadmin, Administrator, and Farmer accounts",
      "Digital harvest reporting with commodity details, quantity, quality, and location",
      "Harvest verification workflow for administrative approval",
      "Daily commodity price management across multiple local markets",
      "Master data management for commodities, categories, and market locations",
      "Report generation with PDF and Excel export functionality",
      "Geographic market management using coordinate-based locations",
      "Responsive web interface optimized for desktop and mobile devices",
    ],
    challenges:
      "One of the primary technical challenges was designing a flexible database capable of supporting continuously changing commodity data without requiring frequent schema modifications. Instead of creating dedicated columns for every commodity, the application utilizes a JSON-based data structure to store dynamic daily pricing information while maintaining a normalized relational database for the rest of the system.\n\nMaintaining data integrity was another important consideration. To prevent duplicate daily price submissions for the same market, composite database constraints were implemented to ensure each market can only have one verified price record per day.",
    lessons:
      "Developing TaniSync reinforced the importance of designing database schemas around evolving business requirements rather than fixed assumptions. The project also strengthened my understanding of Laravel's ecosystem, role-based authorization, database normalization, and building maintainable CRUD applications for real-world users.\n\nAdditionally, I learned how simplifying the application architecture can significantly improve maintainability and deployment efficiency without sacrificing functionality.",
    technologies: [
      "Laravel 12",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "Alpine.js",
      "Vite",
      "Eloquent ORM",
    ],
    cover: "/projects/project-1/cover.png",
    screenshots: [
      "/projects/project-1/1.png",
      "/projects/project-1/2.png",
      "/projects/project-1/3.png",
      "/projects/project-1/4.png",
      "/projects/project-1/5.png",
    ],
    screenshotLabels: [
      "Dashboard Overview",
      "Harvest Submission",
      "Commodity Price Management",
      "Market Management",
      "Reports & Analytics",
    ],
    github: "https://github.com/sedekahillahi",
    role: "Full-Stack Developer",
  },
  {
    slug: "sipanen",
    title: "SiPanen",
    description:
      "A web-based agricultural information system for digitizing crop yield estimation and harvest management with interactive GIS farmland mapping for local farming communities.",
    overview:
      "SiPanen is a web-based agricultural information system developed during my university community service (KKN) project to digitize crop yield estimation and harvest management for local farming communities.\n\nThe platform enables farmers to record farmland boundaries, submit harvest sampling data using the standard metode ubinan, and automatically calculate estimated crop yields and projected market values. Village administrators can monitor harvest estimations, verify submissions, manage commodity prices, and visualize farmland distribution through an interactive GIS dashboard.",
    problem:
      "Many farming communities still rely on manual paperwork and rough estimations to calculate crop yields and monitor agricultural production. This makes it difficult for village administrators to obtain accurate harvest forecasts, maintain farmer records, and estimate the economic value of upcoming harvests.\n\nWithout a centralized digital platform, harvest data is difficult to verify, farmland records become fragmented, and agricultural planning becomes less reliable.",
    solution:
      "SiPanen centralizes harvest estimation, farmer management, commodity pricing, and farmland mapping into a single web application.\n\nFarmers can register their farmland, submit harvest sample data, and instantly receive estimated production and market value calculations. Administrators can verify submissions, manage user accounts, update commodity prices, and monitor agricultural activity through an integrated dashboard.",
    features: [
      "Farmer and Administrator role-based access",
      "Mobile-friendly interface for farmers",
      "Secure PIN authentication for field users",
      "Automated metode ubinan yield estimation",
      "Interactive GIS farmland mapping using Leaflet.js",
      "Harvest verification workflow",
      "Daily commodity price management",
      "Farmer, land, and commodity master data management",
      "Responsive administrative dashboard",
    ],
    challenges:
      "One of the biggest challenges was designing a flexible system capable of handling irregular farmland boundaries. Instead of relying on external GIS services, the application stores polygon coordinate arrays directly in MySQL using Laravel's attribute casting, allowing seamless rendering within Leaflet maps.\n\nAnother challenge involved implementing accurate agricultural yield calculations based on the standardized ubinan method while dynamically incorporating commodity prices to estimate the projected harvest value.",
    lessons:
      "Developing SiPanen strengthened my understanding of Laravel's service-oriented architecture by separating agricultural calculation logic into dedicated service classes. It also provided practical experience integrating GIS mapping into web applications and designing software for users with varying levels of technical literacy.\n\nThe project reinforced the importance of building intuitive interfaces that prioritize simplicity, accessibility, and reliability for real-world users.",
    technologies: [
      "Laravel 13",
      "PHP 8.3+",
      "MySQL",
      "Tailwind CSS v4",
      "Alpine.js",
      "Vite",
      "Leaflet.js",
      "Eloquent ORM",
    ],
    cover: "/projects/project-2/cover.png",
    screenshots: [
      "/projects/project-2/1.png",
      "/projects/project-2/2.png",
      "/projects/project-2/3.png",
      "/projects/project-2/4.png",
      "/projects/project-2/5.png",
      "/projects/project-2/6.png",
      "/projects/project-2/7.png",
    ],
    screenshotLabels: [
      "Dashboard Overview",
      "Interactive GIS Farmland Map",
      "Harvest Estimation Calculator",
      "Commodity Price Management",
      "Farmer Mobile Interface",
      "Farmland Registration",
      "Admin Panel",
    ],
    github: "https://github.com/sedekahillahi",
    role: "Full-Stack Developer",
  },
  {
    slug: "facerefine",
    title: "FaceRefine",
    description:
      "A deep learning–based face detection system that enhances MTCNN accuracy through a fine-tuned VGG16 verification network, reducing false positives by 69.5% on benchmark datasets.",
    overview:
      "FaceRefine is a deep learning–based face detection system that enhances the accuracy of traditional MTCNN detectors by introducing a second-stage verification network built on a fine-tuned VGG16 model.\n\nThe project focuses on reducing false positive detections in challenging real-world scenarios while maintaining high detection performance on small, partially occluded, and low-resolution faces. The system was evaluated using the WIDER FACE and FDDB benchmark datasets.",
    problem:
      "Traditional MTCNN detectors face a trade-off between recall and precision. Lower confidence thresholds improve the detection of difficult faces but significantly increase false positives, while higher thresholds reduce incorrect detections at the cost of missing valid faces.\n\nThis limitation becomes especially apparent in crowded scenes and images containing complex backgrounds.",
    solution:
      "FaceRefine introduces a cascaded detection pipeline consisting of two stages. MTCNN first generates high-recall candidate face regions, which are then verified using a fine-tuned VGG16 classifier trained with Binary Focal Loss. This second-stage verification filters out incorrect detections while preserving difficult face candidates.\n\nThe resulting system significantly improves detection precision while maintaining strong overall performance.",
    features: [
      "Two-stage cascade detection architecture",
      "Fine-tuned VGG16 verification model",
      "Binary Focal Loss optimization",
      "Aspect-ratio preserving preprocessing pipeline",
      "Automated benchmark evaluation",
      "Threshold optimization analysis",
      "Visual detection comparison tools",
    ],
    challenges:
      "Balancing detection accuracy and inference speed was the project's biggest engineering challenge. Improving precision required introducing a second-stage deep neural network, which increased computational cost.\n\nAnother challenge involved preparing candidate face crops without distorting facial geometry. A custom preprocessing pipeline was implemented to preserve aspect ratios before inference, improving classification accuracy.",
    lessons:
      "This project strengthened my understanding of computer vision pipelines, transfer learning, dataset preparation, performance evaluation, and model optimization. It also highlighted the importance of carefully balancing model accuracy, computational efficiency, and deployment trade-offs when designing machine learning systems.",
    technologies: [
      "Python",
      "PyTorch",
      "MTCNN",
      "VGG16",
      "OpenCV",
      "WIDER FACE",
      "FDDB",
    ],
    cover: "/projects/project-3/cover.png",
    screenshots: [
      "/projects/project-3/1.png",
      "/projects/project-3/2.png",
    ],
    screenshotLabels: [
      "Detection Results Comparison",
      "Benchmark Evaluation",
    ],
    github: "https://github.com/sedekahillahi",
    role: "Machine Learning Engineer",
    benchmarkResults: [
      { value: "97.60%", label: "Precision" },
      { value: "94.91%", label: "mAP@0.5" },
      { value: "69.5%", label: "False Positives Reduced" },
      { value: "10.96 FPS", label: "Inference Speed" },
    ],
  },
];
