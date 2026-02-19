const questions = [
  {
    question:
      "___ is any communication or representation of knowledge such as facts, data, or opinions in any medium or form, including textual, numerical, graphic, cartographic narrative, or audiovisual as defined by NIST.",
    choices: ["Information", "Control", "Access", "Authorization"],
    correct_answer: "Information",
    reference: "Week1_2_IntroToInformationAssurance - pg 4",
  },
  {
    question:
      "___ as defined by NIST is a measures that protect and defend information and information systems by ensuring their availability, integrity, authentication, confidentiality, and non-repudiation.",
    choices: [
      "Information Assurance",
      "Information Security",
      "Computer Security",
      "Cybersecurity",
    ],
    correct_answer: "Information Assurance",
    reference: "Week1_2_IntroToInformationAssurance - pg 5",
  },
  {
    question:
      "This term specified the need to secure the physical location of computer technology from outside threats.",
    choices: [
      "Information Assurance",
      "Information Security",
      "Computer Security",
      "Cybersecurity",
    ],
    correct_answer: "Computer Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 7",
  },
  {
    question:
      "___ as the protection of information and its critical elements, including the systems and hardware that use, store, and transmit the information. ",
    choices: [
      "Information Assurance",
      "Information Security",
      "Computer Security",
      "Cybersecurity",
    ],
    correct_answer: "Information Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 8",
  },
  {
    question:
      "According to the National Institute of Standards and Technology, ___ is  the ability to defend or protect the use of cyberspace from cyber attacks.",
    choices: [
      "Information Assurance",
      "Information Security",
      "Computer Security",
      "Cybersecurity",
    ],
    correct_answer: "Cybersecurity",
    reference: "Week1_2_IntroToInformationAssurance - pg 9",
  },
  {
    question:
      "Which is not included in the 5 pillars of information assurance?",
    choices: ["CONFIDENTIALITY", "INTEGRITY", "AVAILABILITY", "CONSISTENCY"],
    correct_answer: "CONSISTENCY",
    reference: "Week1_2_IntroToInformationAssurance - pg 6",
  },
  {
    question:
      "Which is not included in the 5 pillars of information assurance?",
    choices: ["LIABILITY", "INTEGRITY", "NON-REPUDIATION", "AUTHENTICATION"],
    correct_answer: "LIABILITY",
    reference: "Week1_2_IntroToInformationAssurance - pg 6",
  },
  {
    question:
      "Which is not included in the 5 pillars of information assurance?",
    choices: [
      "CONFIDENTIALITY",
      "AUTHENTICATION",
      "SECURITY",
      "NON-REPUDIATION",
    ],
    correct_answer: "SECURITY",
    reference: "Week1_2_IntroToInformationAssurance - pg 6",
  },
  {
    question:
      "To protect the physical items, objects, or areas of an organization from unauthorized access and misuse.",
    choices: [
      "Physical Security",
      "Operations Security",
      "Communications Security",
      "Network Security",
    ],
    correct_answer: "Physical Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 7 notes",
  },
  {
    question:
      "To protect the individual or group of individuals who are authorized to access the organization and its operations.",
    choices: [
      "Physical Security",
      "Personal Security",
      "Communications Security",
      "Network Security",
    ],
    correct_answer: "Personal Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 7 notes",
  },
  {
    question:
      "To protect the details of a particular operation or series of activities.",
    choices: [
      "Physical Security",
      "Personal Security",
      "Operations Security",
      "Network Security",
    ],
    correct_answer: "Operations Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 7 notes",
  },
  {
    question:
      "To protect an organization’s communications media, technology, and content.",
    choices: [
      "Physical Security",
      "Personal Security",
      "Operations Security",
      "Communications Security",
    ],
    correct_answer: "Communications Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 7 notes",
  },
  {
    question: "To protect networking components, connections, and contents",
    choices: [
      "Personal Security",
      "Operations Security",
      "Communications Security",
      "Network Security",
    ],
    correct_answer: "Network Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 7 notes",
  },
  {
    question: "meaning only those with authorization may view certain data.",
    choices: ["CONFIDENTIALITY", "INTEGRITY", "AVAILABILITY", "AUTHENTICATION"],
    correct_answer: "CONFIDENTIALITY",
    reference: "Week1_2_IntroToInformationAssurance - pg 6 notes",
  },
  {
    question:
      "involves assurance that all information systems are protected and not tampered with.",
    choices: ["INTEGRITY", "AVAILABILITY", "AUTHENTICATION", "NON-REPUDIATION"],
    correct_answer: "INTEGRITY",
    reference: "Week1_2_IntroToInformationAssurance - pg 6 notes",
  },
  {
    question:
      "means those who need access to information, are allowed to access it.",
    choices: [
      "CONFIDENTIALITY",
      "AVAILABILITY",
      "AUTHENTICATION",
      "NON-REPUDIATION",
    ],
    correct_answer: "AVAILABILITY",
    reference: "Week1_2_IntroToInformationAssurance - pg 6 notes",
  },
  {
    question:
      "involves ensuring those who have access to information are who they say they are.",
    choices: [
      "CONFIDENTIALITY",
      "INTEGRITY",
      "AUTHENTICATION",
      "NON-REPUDIATION",
    ],
    correct_answer: "AUTHENTICATION",
    reference: "Week1_2_IntroToInformationAssurance - pg 6 notes",
  },
  {
    question:
      "means someone with access to your organization’s information system cannot deny having completed an action within the system, as there should be methods in place to prove that they did make said action.",
    choices: [
      "CONFIDENTIALITY",
      "INTEGRITY",
      "AVAILABILITY",
      "NON-REPUDIATION",
    ],
    correct_answer: "NON-REPUDIATION",
    reference: "Week1_2_IntroToInformationAssurance - pg 6 notes",
  },
  {
    question:
      "The CNSS model of information security evolved from a concept developed by the computer security industry called the ___",
    choices: [
      "C.I.A. triangle",
      "5 pillars of information assurance",
      "Layers of security",
      "Components of an information system",
    ],
    correct_answer: "C.I.A. triangle",
    reference: "Week1_2_IntroToInformationAssurance - pg 8 notes",
  },
  {
    question: "C in C.I.A. Triangle stands for",
    choices: ["confidentiality", "computer", "communications", "call me maybe"],
    correct_answer: "confidentiality",
    reference: "Week1_2_IntroToInformationAssurance - pg 8 notes",
  },
  {
    question: "I in C.I.A. Triangle stands for",
    choices: ["integrity", "information", "internet", "ihh"],
    correct_answer: "integrity",
    reference: "Week1_2_IntroToInformationAssurance - pg 8 notes",
  },
  {
    question: "A in C.I.A. Triangle stands for",
    choices: ["availability", "ahahahaha", "authenticity", "augmented reality"],
    correct_answer: "availability",
    reference: "Week1_2_IntroToInformationAssurance - pg 8 notes",
  },
  {
    question:
      "provides a framework or a bigger picture to secure all information assets related to people, processes, technology, and supplier components for IT and non-IT assets.",
    choices: [
      "Cyber security",
      "Information security",
      "IT security",
      "Information assurance",
    ],
    correct_answer: "Information security",
    reference: "Week1_2_IntroToInformationAssurance - pg 10 notes",
  },
  {
    question:
      "deals with technical controls, and how well they are implemented and managed. Examples of IT security are IDS, IPS, and Firewalls. ",
    choices: [
      "Cyber security",
      "Information security",
      "IT security",
      "Information assurance",
    ],
    correct_answer: "IT security",
    reference: "Week1_2_IntroToInformationAssurance - pg 10 notes",
  },
  {
    question:
      "is a component of IT Security which primarily covers the risk of being exposed in the internet world, where you share, exchange and store your personal and official data.",
    choices: [
      "Cyber security",
      "Information security",
      "IT security",
      "Information assurance",
    ],
    correct_answer: "Cyber security",
    reference: "Week1_2_IntroToInformationAssurance - pg 10 notes",
  },
  {
    question:
      "Which of the following is not a component of an information system?",
    choices: ["Software", "Hardware", "Data", "Information"],
    correct_answer: "Information",
    reference: "Week1_2_IntroToInformationAssurance - pg 12",
  },
  {
    question:
      "Which of the following is not a component of an information system?",
    choices: ["People", "Procedures", "Network", "Security"],
    correct_answer: "Security",
    reference: "Week1_2_IntroToInformationAssurance - pg 12",
  },
  {
    question:
      "Securing information assets is an incremental process that requires coordination, time, and patience. Information security can begin as a grassroots effort in which systems administrators attempt to improve the security of their systems. This is often referred to as a ___.",
    choices: [
      "bottom-up approach",
      "top-down approach",
      "left-right approach",
      "finish-start approach",
    ],
    correct_answer: "bottom-up approach",
    reference: "Week1_2_IntroToInformationAssurance - pg 14 notes",
  },
  {
    question:
      "The ___ has a higher probability of success. With this approach, the project is initiated by upper-level managers who issue policies, procedures, and processes; dictate the goals and expected outcomes; and determine accountability for each required action.",
    choices: [
      "bottom-up approach",
      "top-down approach",
      "left-right approach",
      "finish-start approach",
    ],
    correct_answer: "top-down approach",
    reference: "Week1_2_IntroToInformationAssurance - pg 14 notes",
  },
  {
    question:
      "___ is the key component and the vital force for a successful implementation of an information security program.",
    choices: [
      "Senior management",
      "Social engineering",
      "Hacking",
      "Project management",
    ],
    correct_answer: "Senior management",
    reference: "Week1_2_IntroToInformationAssurance - pg 16",
  },
  {
    question:
      "A senior executive who promotes the project and ensures its support, both financially and administratively, at the highest levels of the organization.",
    choices: [
      "Champion",
      "Team leader",
      "Security policy developers",
      "Risk assessment specialists",
    ],
    correct_answer: "Champion",
    reference: "Week1_2_IntroToInformationAssurance - pg 17",
  },
  {
    question:
      "A project manager who may also be a departmental line manager or staff unit manager, and who understands project management, personnel management, and information security technical requirements.",
    choices: [
      "Team leader",
      "Security policy developers",
      "Risk assessment specialists",
      "Security professionals",
    ],
    correct_answer: "Team leader",
    reference: "Week1_2_IntroToInformationAssurance - pg 17",
  },
  {
    question:
      "People who understand the organizational culture, existing policies, and requirements for developing and implementing successful policies.",
    choices: [
      "Security policy developers",
      "Risk assessment specialists",
      "Security professionals",
      "Systems administrators",
    ],
    correct_answer: "Security policy developers",
    reference: "Week1_2_IntroToInformationAssurance - pg 17",
  },
  {
    question:
      "People who understand financial risk assessment techniques, the value of organizational assets, and the security methods to be used.",
    choices: [
      "Risk assessment specialists",
      "Security professionals",
      "Systems administrators",
      "End users",
    ],
    correct_answer: "Risk assessment specialists",
    reference: "Week1_2_IntroToInformationAssurance - pg 17",
  },
  {
    question:
      "Dedicated, trained, and well-educated specialists in all aspects of information security from both a technical and nontechnical standpoint.",
    choices: [
      "Champion",
      "Security professionals",
      "Systems administrators",
      "End users",
    ],
    correct_answer: "Security professionals",
    reference: "Week1_2_IntroToInformationAssurance - pg 18",
  },
  {
    question:
      "People with the primary responsibility for administering systems that house the information used by the organization.",
    choices: ["Champion", "Team leader", "Systems administrators", "End users"],
    correct_answer: "Systems administrators",
    reference: "Week1_2_IntroToInformationAssurance - pg 18",
  },
  {
    question:
      "Those whom the new system will most directly affect. Ideally, a selection of users from various departments, levels, and degrees of technical knowledge assist the team in focusing on the application of realistic controls that do not disrupt the essential business activities they seek to safeguard",
    choices: [
      "Champion",
      "Team leader",
      "Security policy developers",
      "End users",
    ],
    correct_answer: "End users",
    reference: "Week1_2_IntroToInformationAssurance - pg 18",
  },
  {
    question:
      "Which of the following are not included in the three types of data ownership",
    choices: [
      "Data owners",
      "Data custodians",
      "Data users",
      "Database management",
    ],
    correct_answer: "Database management",
    reference: "Week1_2_IntroToInformationAssurance - pg 19",
  },
  {
    question:
      "Members of senior management who are responsible for the security and use of a particular set of information.",
    choices: [
      "Data owners",
      "Data custodians",
      "Data users",
      "Database management",
    ],
    correct_answer: "Data owners",
    reference: "Week1_2_IntroToInformationAssurance - pg 19 notes",
  },
  {
    question:
      "Responsible for the information and the systems that process, transmit, and store it.",
    choices: [
      "Data owners",
      "Data custodians",
      "Data users",
      "Database management",
    ],
    correct_answer: "Data custodians",
    reference: "Week1_2_IntroToInformationAssurance - pg 19 notes",
  },
  {
    question:
      "Everyone in the organization is responsible for the security of data, so data users are included here as individuals with an information security role.",
    choices: [
      "Data owners",
      "Data custodians",
      "Data users",
      "Database management",
    ],
    correct_answer: "Data users",
    reference: "Week1_2_IntroToInformationAssurance - pg 19 notes",
  },
  {
    question:
      "The administrators and technicians who implement security can be compared to a painter applying oils to canvas.",
    choices: [
      "SECURITY AS ART",
      "SECURITY AS SCIENCE",
      "SECURITY AS A SOCIAL SCIENCE",
      "SECURITY AS A PROTECTION",
    ],
    correct_answer: "SECURITY AS ART",
    reference: "Week1_2_IntroToInformationAssurance - pg 22",
  },
  {
    question:
      "Most scientists agree that specific conditions cause virtually all actions in computer systems. Almost every fault, security hole, and systems malfunction is a result of the interaction of specific hardware and software.",
    choices: [
      "SECURITY AS ART",
      "SECURITY AS SCIENCE",
      "SECURITY AS A SOCIAL SCIENCE",
      "SECURITY AS A PROTECTION",
    ],
    correct_answer: "SECURITY AS SCIENCE",
    reference: "Week1_2_IntroToInformationAssurance - pg 23",
  },
  {
    question:
      "Information security begins and ends with the people inside the organization and the people who interact with the system, intentionally or otherwise.",
    choices: [
      "SECURITY AS ART",
      "SECURITY AS SCIENCE",
      "SECURITY AS A SOCIAL SCIENCE",
      "SECURITY AS A PROTECTION",
    ],
    correct_answer: "SECURITY AS A SOCIAL SCIENCE",
    reference: "Week1_2_IntroToInformationAssurance - pg 24",
  },
  {
    question:
      "Items of fact collected by an organization. Data includes raw numbers, facts, and words.",
    choices: ["Data", "Information", "Information Asset", "Value"],
    correct_answer: "Data",
    reference: "Week1_2_IntroToInformationAssurance - pg 26",
  },
  {
    question:
      "Data that has been organized, structured, and presented to provide additional insight into its  context, worth, and usefulness.",
    choices: ["Data", "Information", "Information Asset", "Value"],
    correct_answer: "Information",
    reference: "Week1_2_IntroToInformationAssurance - pg 26",
  },
  {
    question:
      "The focus of information security; information that has value to the organization, and the systems that store, process, and transmit the information.",
    choices: ["Data", "Information", "Information Asset", "Value"],
    correct_answer: "Information Asset",
    reference: "Week1_2_IntroToInformationAssurance - pg 26",
  },
  {
    question:
      "is the focus of protecting data or information in its various states—at rest (in storage), in processing, and in transmission (over networks)",
    choices: [
      "Data security",
      "Information security",
      "Information assurance",
      "Data assurance",
    ],
    correct_answer: "Data security",
    reference: "Week1_2_IntroToInformationAssurance - pg 27",
  },
  {
    question:
      "is criminal activity that either targets or uses a computer, a computer network or a networked device",
    choices: ["Cybercrime", "Hacking", "Phising", "Malware"],
    correct_answer: "Cybercrime",
    reference: "Week1_2_IntroToInformationAssurance - pg 30",
  },
  {
    question:
      "Cybercriminals pretending to be someone else can trick unsuspecting employees to compromise data.",
    choices: ["Social Engineer", "Hacker", "Rogue Employee", "Spear Phisher"],
    correct_answer: "Social Engineer",
    reference: "Week1_2_IntroToInformationAssurance - pg 31",
  },
  {
    question:
      "Cybercriminals that often hack computers for no criminal reason.",
    choices: ["Hacker", "Rogue Employee", "Spear Phisher", "Ransom Artist"],
    correct_answer: "Hacker",
    reference: "Week1_2_IntroToInformationAssurance - pg 31",
  },
  {
    question:
      "Disgruntled employees present an insider threat to data considered to be the highest risk in organizations",
    choices: [
      "Social Engineer",
      "Rogue Employee",
      "Spear Phisher",
      "Ransom Artist",
    ],
    correct_answer: "Rogue Employee",
    reference: "Week1_2_IntroToInformationAssurance - pg 31",
  },
  {
    question:
      "Cybercriminals pretending to be a legitimate email sender to compromise data.",
    choices: ["Social Engineer", "Hacker", "Spear Phisher", "Ransom Artist"],
    correct_answer: "Spear Phisher",
    reference: "Week1_2_IntroToInformationAssurance - pg 31",
  },
  {
    question:
      "Cybercriminals that exert pressure on the victim to pay them a sum of money to regain access to data.",
    choices: ["Social Engineer", "Hacker", "Rogue Employee", "Ransom Artist"],
    correct_answer: "Ransom Artist",
    reference: "Week1_2_IntroToInformationAssurance - pg 31",
  },
  {
    question: "___ is referred to as malicious code or malicious software.",
    choices: ["Malware", "Firmware", "Freeware", "Shareware"],
    correct_answer: "Malware",
    reference: "Week1_2_IntroToInformationAssurance - pg 35",
  },
  {
    question:
      "___ are often the technology used to implement Trojan horses, logic bombs, back doors, and spyware.",
    choices: ["Bots", "Worms", "Viruses", "Hoaxes"],
    correct_answer: "Bots",
    reference: "Week1_2_IntroToInformationAssurance - pg 36",
  },
  {
    question:
      "___ is placed on a computer to secretly gather information about the user and report it.",
    choices: ["Spyware", "Freeware", "Shareware", "Firmware"],
    correct_answer: "Spyware",
    reference: "Week1_2_IntroToInformationAssurance - pg 36",
  },
  {
    question:
      "consists of code segments (programming instructions) that perform malicious actions. This code behaves much like a virus pathogen that attacks animals and plants, using the cell's own replication machinery to propagate the attack beyond the initial target.",
    choices: ["virus", "worm", "trojan horse", "bot"],
    correct_answer: "virus",
    reference: "Week1_2_IntroToInformationAssurance - pg 37",
  },
  {
    question:
      "a type of malware that is capable of activation and replication without being attached to an existing program.",
    choices: ["Worms", "Viruses", "Trojan horses", "Polymorphic threats"],
    correct_answer: "Worms",
    reference: "Week1_2_IntroToInformationAssurance - pg 38",
  },
  {
    question:
      "___ are frequently disguised as helpful, interesting, or necessary pieces of software, such as the readme.exe files often included with shareware or freeware packages.",
    choices: ["Trojan horses", "Worms", "Viruses", "Bots"],
    correct_answer: "Trojan horses",
    reference: "Week1_2_IntroToInformationAssurance - pg 39",
  },
  {
    question:
      "A ___ actually evolves, changing its size and other external file characteristics to elude detection by antivirus software programs.",
    choices: ["polymorphic threat", "trojan horse", "worm", "virus hoax"],
    correct_answer: "polymorphic threat",
    reference: "Week1_2_IntroToInformationAssurance - pg 40",
  },
  {
    question:
      "Well-meaning people can disrupt the harmony and flow of an organization when they send group e-mails warning of supposedly dangerous viruses that don't exist.",
    choices: ["Virus and Worm Hoaxes", "Spam", "Phishing", "Spoofing"],
    correct_answer: "Virus and Worm Hoaxes",
    reference: "Week1_2_IntroToInformationAssurance - pg 41",
  },
  {
    question:
      "___ is unsolicited commercial e-mail. While many consider ___ a trivial nuisance rather than an attack, it has been used as a means of enhancing malicious code attacks.",
    choices: ["Spam", "Phishing", "Pharming", "Spoofing"],
    correct_answer: "Spam",
    reference: "Week1_2_IntroToInformationAssurance - pg 42",
  },
  {
    question: "A form of e-mail attack is called a ___.",
    choices: ["mail bomb", "spam filter", "firewall", "antivirus"],
    correct_answer: "mail bomb",
    reference: "Week1_2_IntroToInformationAssurance - pg 42",
  },
  {
    question:
      "___ attacks often use Trojans, worms, or other virus technologies to attack an Internet browser's address bar so that the valid URL the user types is modified to be that of an illegitimate Web site.",
    choices: ["Pharming", "Phishing", "Spoofing", "Spamming"],
    correct_answer: "Pharming",
    reference: "Week1_2_IntroToInformationAssurance - pg 43",
  },
  {
    question:
      "A form of pharming targets the Internet DNS system, corrupting legitimate data tables.",
    choices: [
      "Domain Name System (DNS) cache poisoning",
      "SQL injection",
      "Cross-site scripting",
      "Buffer overflow",
    ],
    correct_answer: "Domain Name System (DNS) cache poisoning",
    reference: "Week1_2_IntroToInformationAssurance - pg 43",
  },
  {
    question:
      "a technique for gaining unauthorized access to computers using a forged or modified source IP address to give the perception that messages are coming from a trusted host.",
    choices: ["Spoofing", "Pharming", "Spamming", "Cracking"],
    correct_answer: "Spoofing",
    reference: "Week1_2_IntroToInformationAssurance - pg 44",
  },
  {
    question:
      "Password attacks fall under the category of espionage or trespass just as lock-picking falls under breaking and entering. Attempting to guess or reverse-calculate a password is often called ___.",
    choices: ["cracking", "spoofing", "pharming", "spamming"],
    correct_answer: "cracking",
    reference: "Week1_2_IntroToInformationAssurance - pg 45",
  },
  {
    question:
      "The application of computing and network resources to try every possible password combination is called a ___.",
    choices: [
      "brute force",
      "dictionary attack",
      "phishing attack",
      "social engineering attack",
    ],
    correct_answer: "brute force",
    reference: "Week1_2_IntroToInformationAssurance - pg 46",
  },
  {
    question:
      "The ___, is a variation of the brute force attack that narrows the field by using a dictionary of common passwords and includes information related to the target user, such as names of relatives or pets, and familiar numbers such as phone numbers, addresses, and even Social Security numbers.",
    choices: [
      "dictionary attack",
      "brute force attack",
      "rainbow table attack",
      "replay attack",
    ],
    correct_answer: "dictionary attack",
    reference: "Week1_2_IntroToInformationAssurance - pg 47",
  },
  {
    question:
      "___ are rules adopted for determining expected behavior in modern society and are drawn from ethics, which define socially acceptable behaviors.",
    choices: ["Laws", "Policies", "Standards", "Guidelines"],
    correct_answer: "Laws",
    reference: "Week3_4 Law and Ethics in Information Security - pg 2",
  },
  {
    question: "___ define socially acceptable behaviors.",
    choices: ["Ethics", "Laws", "Policies", "Standards"],
    correct_answer: "Ethics",
    reference: "Week3_4 Law and Ethics in Information Security - pg 2",
  },
  {
    question:
      "___ includes the legal obligation to make restitution for wrongs committed.",
    choices: ["Liability", "Due care", "Due diligence", "Compliance"],
    correct_answer: "Liability",
    reference: "Week3_4 Law and Ethics in Information Security - pg 3",
  },
  {
    question:
      "An organization increases its liability if it refuses to take measures known as ___.",
    choices: ["due care", "due diligence", "compliance", "liability"],
    correct_answer: "due care",
    reference: "Week3_4 Law and Ethics in Information Security - pg 4",
  },
  {
    question:
      "___ requires that an organization make a valid attempt to continually maintain this level of effort.",
    choices: ["Due diligence", "Due care", "Liability", "Compliance"],
    correct_answer: "Due diligence",
    reference: "Week3_4 Law and Ethics in Information Security - pg 4",
  },
  {
    question: "means the organization acts legally and ethically",
    choices: ["due care", "due diligence", "liability", "policy"],
    correct_answer: "due care",
    reference: "Week3_4 Law and Ethics in Information Security - pg 4",
  },
  {
    question:
      "means it ensures compliance with this level of expected behavior.",
    choices: ["due care", "due diligence", "liability", "policy"],
    correct_answer: "due diligence",
    reference: "Week3_4 Law and Ethics in Information Security - pg 4",
  },
  {
    question: "ignorance of a ___ is an acceptable defense.",
    choices: ["policy", "law", "regulation", "standard"],
    correct_answer: "policy",
    reference: "Week3_4 Law and Ethics in Information Security - pg 5",
  },
  {
    question:
      "Which of the following is NOT one of the five criteria for a policy to become enforceable?",
    choices: [
      "Punishment (law)",
      "Dissemination (distribution)",
      "Review (reading)",
      "Comprehension (understanding)",
    ],
    correct_answer: "Punishment (law)",
    reference: "Week3_4 Law and Ethics in Information Security - pg 5-8",
  },
  {
    question:
      "Which of the following is NOT one of the five criteria for a policy to become enforceable?",
    choices: [
      "Authorization",
      "Compliance (agreement)",
      "Uniform enforcement",
      "Dissemination (distribution)",
    ],
    correct_answer: "Authorization",
    reference: "Week3_4 Law and Ethics in Information Security - pg 5-8",
  },
  {
    question:
      "The organization must be able to demonstrate that the relevant policy has been made readily available for review by the employee.",
    choices: [
      "Dissemination (distribution)",
      "Review (reading)",
      "Comprehension (understanding)",
      "Compliance (agreement)",
    ],
    correct_answer: "Dissemination (distribution)",
    reference: "Week3_4 Law and Ethics in Information Security - pg 6",
  },
  {
    question:
      "The organization must be able to demonstrate that it disseminated the document in an intelligible form, including versions for employees who are illiterate, reading-impaired, and unable to read English.",
    choices: [
      "Review (reading)",
      "Dissemination (distribution)",
      "Comprehension (understanding)",
      "Compliance (agreement)",
    ],
    correct_answer: "Review (reading)",
    reference: "Week3_4 Law and Ethics in Information Security - pg 6",
  },
  {
    question:
      "The organization must be able to demonstrate that the employee understands the requirements and content of the policy.",
    choices: [
      "Comprehension (understanding)",
      "Review (reading)",
      "Dissemination (distribution)",
      "Compliance (agreement)",
    ],
    correct_answer: "Comprehension (understanding)",
    reference: "Week3_4 Law and Ethics in Information Security - pg 7",
  },
  {
    question:
      "The organization must be able to demonstrate that the employee agreed to comply with the policy through act or affirmation.",
    choices: [
      "Compliance (agreement)",
      "Comprehension (understanding)",
      "Review (reading)",
      "Dissemination (distribution)",
    ],
    correct_answer: "Compliance (agreement)",
    reference: "Week3_4 Law and Ethics in Information Security - pg 7",
  },
  {
    question:
      "The organization must be able to demonstrate that the policy has been uniformly enforced, regardless of employee status or assignment.",
    choices: [
      "Uniform enforcement",
      "Compliance (agreement)",
      "Comprehension (understanding)",
      "Dissemination (distribution)",
    ],
    correct_answer: "Uniform enforcement",
    reference: "Week3_4 Law and Ethics in Information Security - pg 8",
  },
  {
    question:
      "___ comprises a wide variety of laws that govern a nation or state and deal with the relationships and conflicts between organizations and people.",
    choices: ["Civil law", "Criminal law", "Private law", "Public law"],
    correct_answer: "Civil law",
    reference: "Week3_4 Law and Ethics in Information Security - pg 9",
  },
  {
    question:
      "___ addresses activities and conduct harmful to society, and is actively enforced by the state.",
    choices: ["Criminal law", "Civil law", "Private law", "Public law"],
    correct_answer: "Criminal law",
    reference: "Week3_4 Law and Ethics in Information Security - pg 9",
  },
  {
    question:
      "___ encompasses family law, commercial law, and labor law, and regulates the relationship between individuals and organizations.",
    choices: ["Private law", "Public law", "Civil law", "Criminal law"],
    correct_answer: "Private law",
    reference: "Week3_4 Law and Ethics in Information Security - pg 10",
  },
  {
    question:
      "___ regulates the structure and administration of government agencies and their relationships with citizens, employees, and other governments.",
    choices: ["Public law", "Private law", "Civil law", "Criminal law"],
    correct_answer: "Public law",
    reference: "Week3_4 Law and Ethics in Information Security - pg 10",
  },
  {
    question:
      "In the context of information security, the right of individuals or groups to protect themselves and their information from unauthorized access, providing confidentiality is called ___.",
    choices: ["privacy", "security", "integrity", "authentication"],
    correct_answer: "privacy",
    reference: "Week3_4 Law and Ethics in Information Security - pg 11",
  },
  {
    question:
      "Ignorance of the law is no excuse; however, ignorance of policy and procedures is.",
    choices: ["Ignorance", "Accident", "Intent", "Compliance"],
    correct_answer: "Ignorance",
    reference: "Week3_4 Law and Ethics in Information Security - pg 16",
  },
  {
    question:
      "People who have authorization and privileges to manage information within the organization are most likely to cause harm or damage by ___.",
    choices: ["Accident", "Ignorance", "Intent", "Negligence"],
    correct_answer: "Accident",
    reference: "Week3_4 Law and Ethics in Information Security - pg 17",
  },
  {
    question:
      "Criminal or unethical intent goes to the state of mind of the person performing the act; it is often necessary to establish criminal intent to successfully prosecute offenders.",
    choices: ["Intent", "Accident", "Ignorance", "Negligence"],
    correct_answer: "Intent",
    reference: "Week3_4 Law and Ethics in Information Security - pg 18",
  },
  {
    question:
      "Which of the following is NOT one of the three categories of deterring unethical and illegal behavior?",
    choices: ["Negligence", "Ignorance", "Accident", "Intent"],
    correct_answer: "Negligence",
    reference: "Week3_4 Law and Ethics in Information Security - pg 16-18",
  },
  {
    question:
      'was established in 1947 as "the world\'s first educational and scientific computing society." It is one of the few organizations that strongly promotes education and provides discounts for student members.',
    choices: ["ACM", "SANS", "ISACA", "ISSA"],
    correct_answer: "ACM",
    reference: "Week3_4 Law and Ethics in Information Security - pg 21",
  },
  {
    question:
      "___ is a nonprofit organization that focuses on the development and implementation of information security certifications and credentials.",
    choices: ["(ISC)2", "ACM", "SANS", "ISACA"],
    correct_answer: "(ISC)2",
    reference: "Week3_4 Law and Ethics in Information Security - pg 22",
  },
  {
    question:
      "___ was founded in 1989 as a professional research and education cooperative organization and has awarded certifications to more than 55,000 information security professionals.",
    choices: ["SANS", "ACM", "(ISC)2", "ISACA"],
    correct_answer: "SANS",
    reference: "Week3_4 Law and Ethics in Information Security - pg 23",
  },
  {
    question:
      "Originally known as the Information Systems Audit and Control Association, ___ is a professional association that focuses on auditing, control, and security.",
    choices: ["ISACA", "SANS", "ACM", "(ISC)2"],
    correct_answer: "ISACA",
    reference: "Week3_4 Law and Ethics in Information Security - pg 24",
  },
  {
    question:
      "___ is a nonprofit society of more than 10,000 information security professionals in over 100 countries. Its primary mission is to bring together qualified information security practitioners for information exchange and educational development.",
    choices: ["ISSA", "ISACA", "SANS", "ACM"],
    correct_answer: "ISSA",
    reference: "Week3_4 Law and Ethics in Information Security - pg 25",
  },
  {
    question: "Which of the following is NOT one of the 7 Key GDPR Principles?",
    choices: [
      "Availability",
      "Lawful, Fair and Transparent",
      "Accurate",
      "Clearly Communicated",
    ],
    correct_answer: "Availability",
    reference: "Week3_4 Law and Ethics in Information Security - pg 26-28",
  },
  {
    question: "Which of the following is NOT one of the 7 Key GDPR Principles?",
    choices: [
      "Authentication",
      "Specific and Relevant",
      "Securely Stored",
      "Integrity and Confidentiality",
    ],
    correct_answer: "Authentication",
    reference: "Week3_4 Law and Ethics in Information Security - pg 26-28",
  },
  {
    question:
      "GDPR Principle: Data must be processed lawfully and fairly in a transparent method.",
    choices: [
      "Lawful, Fair and Transparent",
      "Accurate",
      "Clearly Communicated",
      "Specific and Relevant",
    ],
    correct_answer: "Lawful, Fair and Transparent",
    reference: "Week3_4 Law and Ethics in Information Security - pg 26",
  },
  {
    question:
      "GDPR Principle: Collected data must be precise and free of errors.",
    choices: [
      "Accurate",
      "Lawful, Fair and Transparent",
      "Clearly Communicated",
      "Specific and Relevant",
    ],
    correct_answer: "Accurate",
    reference: "Week3_4 Law and Ethics in Information Security - pg 26",
  },
  {
    question:
      "GDPR Principle: The purpose and intended use of data should be clearly specified to the subjects and captured with their explicit approval.",
    choices: [
      "Clearly Communicated",
      "Accurate",
      "Specific and Relevant",
      "Securely Stored",
    ],
    correct_answer: "Clearly Communicated",
    reference: "Week3_4 Law and Ethics in Information Security - pg 26",
  },
  {
    question:
      "GDPR Principle: Collect only relevant data – specific to its intended use.",
    choices: [
      "Specific and Relevant",
      "Clearly Communicated",
      "Accurate",
      "Securely Stored",
    ],
    correct_answer: "Specific and Relevant",
    reference: "Week3_4 Law and Ethics in Information Security - pg 27",
  },
  {
    question:
      "GDPR Principle: Personal information of your users must be stored securely in an encrypted form.",
    choices: [
      "Securely Stored",
      "Integrity and Confidentiality",
      "Accountability of Controllers",
      "Accurate",
    ],
    correct_answer: "Securely Stored",
    reference: "Week3_4 Law and Ethics in Information Security - pg 27",
  },
  {
    question:
      "GDPR Principle: Personal information must be kept confidential and the integrity of the data must be maintained.",
    choices: [
      "Integrity and Confidentiality",
      "Securely Stored",
      "Accountability of Controllers",
      "Lawful, Fair and Transparent",
    ],
    correct_answer: "Integrity and Confidentiality",
    reference: "Week3_4 Law and Ethics in Information Security - pg 27",
  },
  {
    question:
      "GDPR Principle: Data controllers must be accountable for the security of the personal data of users.",
    choices: [
      "Accountability of Controllers",
      "Integrity and Confidentiality",
      "Securely Stored",
      "Specific and Relevant",
    ],
    correct_answer: "Accountability of Controllers",
    reference: "Week3_4 Law and Ethics in Information Security - pg 28",
  },
  {
    question:
      "broadly applicable to individuals and legal entities that process personal information, with some exceptions. The law has extraterritorial application, applying not only to businesses with offices in the Philippines, but when equipment based in the Philippines is used for processing.",
    choices: ["Data Privacy Act of 2012", "GDPR", "Civil Law", "Criminal Law"],
    correct_answer: "Data Privacy Act of 2012",
    reference: "Week3_4 Law and Ethics in Information Security - pg 29",
  },
  {
    question:
      "___ is a high-level document that defines the rules and expectations for acceptable behavior or actions within an organization.",
    choices: ["Policy", "Standards", "Practices", "Blueprint"],
    correct_answer: "Policy",
    reference: "Week5_6 Planning for Security - pg 2 notes",
  },
  {
    question:
      "___ provides specific, detailed requirements or technical specifications that must be followed to comply with policy.",
    choices: ["Standards", "Policy", "Practices", "Guidelines"],
    correct_answer: "Standards",
    reference: "Week5_6 Planning for Security - pg 2 notes",
  },
  {
    question:
      "___ are the actual procedures or methods followed to implement policies and standards.",
    choices: ["Practices", "Standards", "Policy", "Blueprint"],
    correct_answer: "Practices",
    reference: "Week5_6 Planning for Security - pg 2 notes",
  },
  {
    question:
      "___ sets the long-term direction to be taken by the organization and each of its component parts.",
    choices: [
      "Strategic planning",
      "Tactical planning",
      "Operational planning",
      "Contingency planning",
    ],
    correct_answer: "Strategic planning",
    reference: "Week5_6 Planning for Security - pg 3",
  },
  {
    question:
      "___ focuses on short-term undertakings that will be completed within one or two years.",
    choices: [
      "Tactical planning",
      "Strategic planning",
      "Operational planning",
      "Contingency planning",
    ],
    correct_answer: "Tactical planning",
    reference: "Week5_6 Planning for Security - pg 4",
  },
  {
    question:
      "Managers and employees use ___ derived from tactical planning to organize the ongoing, day-to-day performance of tasks.",
    choices: [
      "Operational planning",
      "Strategic planning",
      "Tactical planning",
      "Contingency planning",
    ],
    correct_answer: "Operational planning",
    reference: "Week5_6 Planning for Security - pg 6",
  },
  {
    question:
      "___ describes the entire function of controlling, or governing, the processes used by a group to accomplish some objective.",
    choices: ["Governance", "Management", "Policy", "Planning"],
    correct_answer: "Governance",
    reference: "Week5_6 Planning for Security - pg 7",
  },
  {
    question:
      "Standards may be informal or part of an organizational culture, as in ___.",
    choices: [
      "De facto standards",
      "De jure standards",
      "Formal standards",
      "Technical standards",
    ],
    correct_answer: "De facto standards",
    reference: "Week5_6 Planning for Security - pg 9",
  },
  {
    question:
      "Standards may be published, scrutinized, and ratified by a group, as in formal or ___.",
    choices: [
      "De jure standards",
      "De facto standards",
      "Informal standards",
      "Organizational standards",
    ],
    correct_answer: "De jure standards",
    reference: "Week5_6 Planning for Security - pg 9",
  },
  {
    question:
      "is an executive-level document, usually drafted by or in cooperation with the organization’s chief information officer.",
    choices: [
      "Enterprise Information Security Policy (EISP)",
      "Issue-Specific Security Policy (ISSP)",
      "Systems-Specific Security Policy (SysSP)",
      "Access Control Policy",
    ],
    correct_answer: "Enterprise Information Security Policy (EISP)",
    reference: "Week5_6 Planning for Security - pg 11",
  },
  {
    question:
      "is an executive-level document, usually drafted by or in cooperation with the organization’s chief information officer.",
    choices: [
      "Enterprise Information Security Policy (EISP)",
      "Issue-Specific Security Policy (ISSP)",
      "Systems-Specific Security Policy (SysSP)",
      "Access Control Policy",
    ],
    correct_answer: "Issue-Specific Security Policy (ISSP)",
    reference: "Week5_6 Planning for Security - pg 14",
  },
  {
    question:
      "___ often function as standards or procedures to be used when configuring or maintaining systems.",
    choices: [
      "Systems-Specific Security Policies (SysSPs)",
      "Enterprise Information Security Policies (EISPs)",
      "Issue-Specific Security Policies (ISSPs)",
      "Access Control Policies",
    ],
    correct_answer: "Systems-Specific Security Policies (SysSPs)",
    reference: "Week5_6 Planning for Security - pg 18",
  },
  {
    question:
      "created by management to guide the implementation and configuration of technology and to address the behavior of employees in ways that support information security.",
    choices: [
      "Managerial guidance SysSPs",
      "Technical Specifications SysSPs",
      "Strategic planning SysSPs",
      "Administrative SysSPs",
    ],
    correct_answer: "Managerial guidance SysSPs",
    reference: "Week5_6 Planning for Security - pg 20",
  },
  {
    question:
      "While a manager can work with a systems administrator to create managerial policy, the systems administrator in turn might need to create a policy to implement the managerial policy.",
    choices: [
      "Managerial guidance SysSPs",
      "Technical Specifications SysSPs",
      "Strategic planning SysSPs",
      "Administrative SysSPs",
    ],
    correct_answer: "Technical Specifications SysSPs",
    reference: "Week5_6 Planning for Security - pg 21",
  },
  {
    question:
      "consist of details about user access and use permissions and privileges for an organizational asset or resource.",
    choices: [
      "Access control lists (ACLs)",
      "Configuration rules",
      "Security blueprints",
      "Managerial guidance SysSPs",
    ],
    correct_answer: "Access control lists (ACLs)",
    reference: "Week5_6 Planning for Security - pg 22",
  },
  {
    question:
      "___ govern how a security system reacts to the data it receives.",
    choices: [
      "Configuration rules",
      "Access control lists (ACLs)",
      "Security policies",
      "Combination SysSPs",
    ],
    correct_answer: "Configuration rules",
    reference: "Week5_6 Planning for Security - pg 23",
  },
  {
    question:
      "are living documents that must be managed and nurtured, and they are constantly changing and growing.",
    choices: ["blueprint", "framework", "policies", "practice"],
    correct_answer: "policies",
    reference: "Week5_6 Planning for Security - pg 24",
  },
  {
    question:
      "specifies tasks and the order in which they are to be accomplished",
    choices: ["blueprint", "framework", "policies", "practice"],
    correct_answer: "blueprint",
    reference: "Week5_6 Planning for Security - pg 32",
  },
  {
    question:
      "the philosophical framework from which the blueprint is designed, like the style or methodology in which an architect was trained.",
    choices: ["blueprint", "framework", "policies", "practice"],
    correct_answer: "framework",
    reference: "Week5_6 Planning for Security - pg 32",
  },
  {
    question:
      "Which of the following is NOT one of the three levels of control that information security safeguards provide?",
    choices: ["Physical", "Managerial", "Operational", "Technical"],
    correct_answer: "Physical",
    reference: "Week5_6 Planning for Security - pg 34",
  },
  {
    question:
      "___ controls set the direction and scope of the security process and provide detailed instructions for its conduct.",
    choices: ["Managerial", "Operational", "Technical", "Strategic"],
    correct_answer: "Managerial",
    reference: "Week5_6 Planning for Security - pg 34",
  },
  {
    question:
      "___ controls address personnel security, physical security, and the protection of production inputs and outputs.",
    choices: ["Operational", "Managerial", "Technical", "Administrative"],
    correct_answer: "Operational",
    reference: "Week5_6 Planning for Security - pg 34",
  },
  {
    question:
      "___ controls are the tactical and technical implementations of security in the organization.",
    choices: ["Technical", "Managerial", "Operational", "Strategic"],
    correct_answer: "Technical",
    reference: "Week5_6 Planning for Security - pg 34",
  },
  {
    question:
      "The ___ program is the responsibility of the CISO and is a control measure designed to reduce incidents of accidental security breaches by employees.",
    choices: ["SETA", "EISP", "ISSP", "SysSP"],
    correct_answer: "SETA",
    reference: "Week5_6 Planning for Security - pg 36",
  },
  {
    question:
      "___ provides employees with detailed information and hands-on instruction to prepare them to perform their duties securely.",
    choices: [
      "Security training",
      "Security education",
      "Security awareness",
      "Security policy",
    ],
    correct_answer: "Security training",
    reference: "Week5_6 Planning for Security - pg 41",
  },
  {
    question:
      "A ___ program is designed to keep information security at the forefront of users' minds.",
    choices: [
      "Security awareness",
      "Security training",
      "Security education",
      "Security governance",
    ],
    correct_answer: "Security awareness",
    reference: "Week5_6 Planning for Security - pg 42",
  },
  {
    question:
      "The ___ is the most cost-effective method of disseminating security information and news to employees.",
    choices: [
      "Security newsletter",
      "Security poster",
      "Security video",
      "Security seminar",
    ],
    correct_answer: "Security newsletter",
    reference: "Week5_6 Planning for Security - pg 42",
  },
  {
    question:
      "A key role for all managers is ___, which assures the continuous availability of information systems.",
    choices: [
      "Contingency planning",
      "Strategic planning",
      "Tactical planning",
      "Operational planning",
    ],
    correct_answer: "Contingency planning",
    reference: "Week5_6 Planning for Security - pg 43",
  },
  {
    question:
      "prepared by the organization to anticipate, react to, and recover from events that threaten the security of information and information assets in the organization.",
    choices: [
      "Contingency plan",
      "Strategic plan",
      "Tactical plan",
      "Operational plan",
    ],
    correct_answer: "Contingency plan",
    reference: "Week5_6 Planning for Security - pg 44",
  },
  {
    question:
      "The ___ focuses on immediate response, but if the attack escalates or is disastrous, the process moves on to disaster recovery and the BC plan.",
    choices: [
      "Incident Response Plan (IR Plan)",
      "Disaster Recovery Plan (DR Plan)",
      "Business Continuity Plan (BC Plan)",
      "Contingency Plan",
    ],
    correct_answer: "Incident Response Plan (IR Plan)",
    reference: "Week5_6 Planning for Security - pg 46",
  },
  {
    question:
      "The ___ typically focuses on restoring systems at the original site after disasters occur.",
    choices: [
      "Disaster Recovery Plan (DR Plan)",
      "Incident Response Plan (IR Plan)",
      "Business Continuity Plan (BC Plan)",
      "Contingency Plan",
    ],
    correct_answer: "Disaster Recovery Plan (DR Plan)",
    reference: "Week5_6 Planning for Security - pg 47",
  },
  {
    question:
      "The ___ occurs concurrently with the DR plan when the damage is major or ongoing, and establishes critical business functions at an alternate site.",
    choices: [
      "Business Continuity Plan (BC Plan)",
      "Incident Response Plan (IR Plan)",
      "Disaster Recovery Plan (DR Plan)",
      "Strategic Plan",
    ],
    correct_answer: "Business Continuity Plan (BC Plan)",
    reference: "Week5_6 Planning for Security - pg 48",
  },
  {
    question:
      "In the Contingency Planning Team, the ___ is a high-level manager to support, promote, and endorse the findings of the project.",
    choices: ["Champion", "Project Manager", "Team Members", "CISO"],
    correct_answer: "Champion",
    reference: "Week5_6 Planning for Security - pg 49",
  },
  {
    question:
      "In the Contingency Planning Team, the ___ leads the project and makes sure a sound project planning process is used.",
    choices: ["Project Manager", "Champion", "Team Members", "CISO"],
    correct_answer: "Project Manager",
    reference: "Week5_6 Planning for Security - pg 49",
  },
  {
    question:
      "In the Contingency Planning Team, the ___ should be the managers or their representatives from the various communities of interest: business, IT, and information security. ",
    choices: ["Project Manager", "Champion", "Team Members", "CISO"],
    correct_answer: "Team Members",
    reference: "Week5_6 Planning for Security - pg 49",
  },
  {
    question:
      "Which of the following is NOT one of the three major undertakings of risk management?",
    choices: [
      "Risk avoidance",
      "Risk identification",
      "Risk assessment",
      "Risk control",
    ],
    correct_answer: "Risk avoidance",
    reference: "Week8_Risk_Management - pg 2",
  },
  {
    question:
      "___ means you must identify, examine, and understand the current information and systems in your organization.",
    choices: [
      "Know yourself",
      "Know the enemy",
      "Risk identification",
      "Risk assessment",
    ],
    correct_answer: "Know yourself",
    reference: "Week8_Risk_Management - pg 5",
  },
  {
    question:
      "___ means identifying, examining, and understanding the threats facing the organization.",
    choices: [
      "Know the enemy",
      "Know yourself",
      "Risk identification",
      "Risk control",
    ],
    correct_answer: "Know the enemy",
    reference: "Week8_Risk_Management - pg 6",
  },
  {
    question:
      "A ___ strategy requires that information security professionals know their organizations' information assets—that is, how to identify, classify, and prioritize them.",
    choices: [
      "Risk management",
      "Risk control",
      "Risk avoidance",
      "Risk transfer",
    ],
    correct_answer: "Risk management",
    reference: "Week8_Risk_Management - pg 7",
  },
  {
    question:
      "___ is used for the most sensitive corporate information that must be tightly controlled, even within the company.",
    choices: ["Confidential", "Internal", "External", "Public"],
    correct_answer: "Confidential",
    reference: "Week8_Risk_Management - pg 13",
  },
  {
    question:
      "___ is used for all internal information that does not meet the criteria for the confidential category and is to be viewed only by corporate employees, authorized contractors, and other third parties.",
    choices: ["Internal", "Confidential", "External", "Public"],
    correct_answer: "Internal",
    reference: "Week8_Risk_Management - pg 14",
  },
  {
    question:
      "___ refers to all information that has been approved by management for public release.",
    choices: ["External", "Internal", "Confidential", "Restricted"],
    correct_answer: "External",
    reference: "Week8_Risk_Management - pg 14",
  },
  {
    question:
      "Which of the following is NOT one of the data classification categories used by corporate and government organizations?",
    choices: ["Restricted", "Confidential", "Internal", "External"],
    correct_answer: "Restricted",
    reference: "Week8_Risk_Management - pg 13-14",
  },
  {
    question:
      "The process of assigning financial value or worth to each information asset is known as ___.",
    choices: [
      "Information asset valuation",
      "Risk assessment",
      "Risk identification",
      "Threat assessment",
    ],
    correct_answer: "Information asset valuation",
    reference: "Week8_Risk_Management - pg 15",
  },
  {
    question:
      "A straightforward process known as ___ is used to prioritize each asset once the inventory and value assessment are complete.",
    choices: [
      "Weighted factor analysis",
      "Cost-benefit analysis",
      "Risk assessment",
      "Threat assessment",
    ],
    correct_answer: "Weighted factor analysis",
    reference: "Week8_Risk_Management - pg 17",
  },
  {
    question:
      "In weighted factor analysis, each information asset is assigned scores for a set of assigned critical factors. A score is assessed according to three assigned critical factors from ___.",
    choices: ["0.1 to 1.0", "0 to 100", "1 to 10", "1 to 5"],
    correct_answer: "0.1 to 1.0",
    reference: "Week8_Risk_Management - pg 18",
  },
  {
    question:
      "In weighted factor analysis, each critical factor is assigned a weight ranging from ___ to show the criterion's assigned importance for the organization.",
    choices: ["1 to 100", "0.1 to 1.0", "1 to 10", "0 to 100"],
    correct_answer: "1 to 100",
    reference: "Week8_Risk_Management - pg 18",
  },
  {
    question:
      "The examination of each threat to assess its potential to endanger the organization is known as a ___.",
    choices: [
      "Threat assessment",
      "Risk assessment",
      "Vulnerability assessment",
      "Impact assessment",
    ],
    correct_answer: "Threat assessment",
    reference: "Week8_Risk_Management - pg 21",
  },
  {
    question:
      "___ are specific avenues that threat agents can exploit to attack an information asset.",
    choices: ["Vulnerabilities", "Threats", "Risks", "Exposures"],
    correct_answer: "Vulnerabilities",
    reference: "Week8_Risk_Management - pg 22",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "Copyrighted works developed in-house and stored on intranet servers can be copied without permission unless the router is configured to limit access from outsiders"?',
    choices: [
      "Compromises to intellectual property",
      "Espionage or trespass",
      "Information extortion",
      "Theft",
    ],
    correct_answer: "Compromises to intellectual property",
    reference: "Week8_Risk_Management - pg 23",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "This information asset (router) may have little intrinsic value, but other assets protected by this device could be attacked if it does not perform correctly or is compromised"?',
    choices: [
      "Espionage or trespass",
      "Compromises to intellectual property",
      "Software attacks",
      "Sabotage or vandalism",
    ],
    correct_answer: "Espionage or trespass",
    reference: "Week8_Risk_Management - pg 23",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "All information assets in the organization are subject to forces of nature unless suitable controls are provided"?',
    choices: [
      "Forces of nature",
      "Deviations in quality of service",
      "Technical hardware failures or errors",
      "Technological obsolescence",
    ],
    correct_answer: "Forces of nature",
    reference: "Week8_Risk_Management - pg 23",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "Employees or contractors may cause an outage if configuration errors are made"?',
    choices: [
      "Human error or failure",
      "Technical software failures or errors",
      "Sabotage or vandalism",
      "Deviations in quality of service",
    ],
    correct_answer: "Human error or failure",
    reference: "Week8_Risk_Management - pg 23",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "If attackers bypass the router or compromise it and then enter your network, they may encrypt your data in place"?',
    choices: [
      "Information extortion",
      "Espionage or trespass",
      "Software attacks",
      "Theft",
    ],
    correct_answer: "Information extortion",
    reference: "Week8_Risk_Management - pg 23",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "Power system failures are always possible. Unless suitable electrical power conditioning is provided, failure is probable over time"?',
    choices: [
      "Deviations in quality of service",
      "Technical hardware failures or errors",
      "Forces of nature",
      "Technological obsolescence",
    ],
    correct_answer: "Deviations in quality of service",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "The Internet protocol is vulnerable to denial of service. This device may be subject to defacement or cache poisoning"?',
    choices: [
      "Sabotage or vandalism",
      "Software attacks",
      "Espionage or trespass",
      "Information extortion",
    ],
    correct_answer: "Sabotage or vandalism",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "The Internet protocol is vulnerable to denial of service. Outsider IP fingerprinting activities can reveal sensitive information unless suitable controls are implemented"?',
    choices: [
      "Software attacks",
      "Sabotage or vandalism",
      "Espionage or trespass",
      "Theft",
    ],
    correct_answer: "Software attacks",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "Hardware can fail and cause an outage"?',
    choices: [
      "Technical hardware failures or errors",
      "Technical software failures or errors",
      "Deviations in quality of service",
      "Human error or failure",
    ],
    correct_answer: "Technical hardware failures or errors",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "Vendor-supplied routing software could fail and cause an outage"?',
    choices: [
      "Technical software failures or errors",
      "Technical hardware failures or errors",
      "Software attacks",
      "Deviations in quality of service",
    ],
    correct_answer: "Technical software failures or errors",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "If this asset is not reviewed and periodically updated, it may fall too far behind its vendor support model to be kept in service"?',
    choices: [
      "Technological obsolescence",
      "Technical software failures or errors",
      "Technical hardware failures or errors",
      "Deviations in quality of service",
    ],
    correct_answer: "Technological obsolescence",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      'Which threat\'s possible vulnerability states: "Data has value and can be stolen. Routers are important network devices; their controls are critical layers in your defense in depth"?',
    choices: [
      "Theft",
      "Information extortion",
      "Espionage or trespass",
      "Compromises to intellectual property",
    ],
    correct_answer: "Theft",
    reference: "Week8_Risk_Management - pg 24",
  },
  {
    question:
      "Which of the following is NOT a threat listed in the Specifying Asset Vulnerabilities table?",
    choices: [
      "Social engineering",
      "Compromises to intellectual property",
      "Forces of nature",
      "Information extortion",
    ],
    correct_answer: "Social engineering",
    reference: "Week8_Risk_Management - pg 23-24",
  },
  {
    question:
      "Which of the following is NOT a threat listed in the Specifying Asset Vulnerabilities table?",
    choices: [
      "Denial of service",
      "Human error or failure",
      "Sabotage or vandalism",
      "Technological obsolescence",
    ],
    correct_answer: "Denial of service",
    reference: "Week8_Risk_Management - pg 23-24",
  },
  {
    question: "___ assigns a risk rating or score to each information asset.",
    choices: [
      "Risk assessment",
      "Risk identification",
      "Risk control",
      "Risk management",
    ],
    correct_answer: "Risk assessment",
    reference: "Week8_Risk_Management_B - pg 2",
  },
  {
    question: "Loss Frequency = ___",
    choices: [
      "Likelihood * Attack Success Probability",
      "Asset Value * Probable Loss",
      "Loss Frequency * Loss Magnitude",
      "SLE * ARO",
    ],
    correct_answer: "Likelihood * Attack Success Probability",
    reference: "Week8_Risk_Management_B - pg 4",
  },
  {
    question: "Loss Magnitude = ___",
    choices: [
      "Asset Value * Probable Loss",
      "Likelihood * Attack Success Probability",
      "Loss Frequency * Loss Magnitude",
      "ALE * ARO",
    ],
    correct_answer: "Asset Value * Probable Loss",
    reference: "Week8_Risk_Management_B - pg 4",
  },
  {
    question:
      "RISK is the Probability of a Successful Attack on the Organization multiplied by the Expected Loss from a Successful Attack, plus ___.",
    choices: [
      "The Uncertainty of estimates of all stated values",
      "The Annualized Rate of Occurrence",
      "The Cost-Benefit Analysis",
      "The Exposure Factor",
    ],
    correct_answer: "The Uncertainty of estimates of all stated values",
    reference: "Week8_Risk_Management_B - pg 4",
  },
  {
    question:
      "___ describes an assessment of the likelihood of an attack combined with its expected probability of success if it targets your organization.",
    choices: [
      "Loss frequency",
      "Loss magnitude",
      "Risk rating",
      "Threat assessment",
    ],
    correct_answer: "Loss frequency",
    reference: "Week8_Risk_Management_B - pg 5",
  },
  {
    question: "Loss frequency is also known as the ___.",
    choices: [
      "Annualized rate of occurrence",
      "Single loss expectancy",
      "Annualized loss expectancy",
      "Exposure factor",
    ],
    correct_answer: "Annualized rate of occurrence",
    reference: "Week8_Risk_Management_B - pg 5",
  },
  {
    question:
      "The second half of the loss frequency calculation is determining the ___.",
    choices: [
      "Probability of an attack's success",
      "Loss magnitude",
      "Annualized loss expectancy",
      "Exposure factor",
    ],
    correct_answer: "Probability of an attack's success",
    reference: "Week8_Risk_Management_B - pg 7",
  },
  {
    question:
      "Combining the likelihood and attack success probability results in an assessment of the ___.",
    choices: [
      "Loss event frequency",
      "Loss magnitude",
      "Risk rating",
      "Annualized loss expectancy",
    ],
    correct_answer: "Loss event frequency",
    reference: "Week8_Risk_Management_B - pg 8",
  },
  {
    question:
      "The quantity that determines how much of an information asset could be lost in a successful attack is known as the ___ or asset exposure.",
    choices: [
      "Loss magnitude",
      "Loss frequency",
      "Risk rating",
      "Exposure factor",
    ],
    correct_answer: "Loss magnitude",
    reference: "Week8_Risk_Management_B - pg 9",
  },
  {
    question:
      "For the purpose of relative and simplistic risk determination, risk equals ___.",
    choices: [
      "Loss frequency times loss magnitude plus an element of uncertainty",
      "Loss magnitude times exposure factor",
      "Single loss expectancy times annualized rate of occurrence",
      "E=mc2",
    ],
    correct_answer:
      "Loss frequency times loss magnitude plus an element of uncertainty",
    reference: "Week8_Risk_Management_B - pg 10",
  },
  {
    question:
      "The left-over risk after the organization has done everything feasible to protect its assets is called ___.",
    choices: [
      "Residual risk",
      "Inherent risk",
      "Accepted risk",
      "Controlled risk",
    ],
    correct_answer: "Residual risk",
    reference: "Week8_Risk_Management_B - pg 13",
  },
  {
    question:
      "The amount of risk the organization is willing to tolerate is called ___.",
    choices: [
      "Risk appetite",
      "Residual risk",
      "Risk rating",
      "Risk threshold",
    ],
    correct_answer: "Risk appetite",
    reference: "Week8_Risk_Management_B - pg 13",
  },
  {
    question:
      "Which of the following is NOT one of the five risk control strategies?",
    choices: ["Avoidance", "Defense", "Transfer", "Mitigation"],
    correct_answer: "Avoidance",
    reference: "Week8_Risk_Management_B - pg 19",
  },
  {
    question:
      "The ___ control strategy attempts to prevent the exploitation of vulnerabilities and is the preferred approach to controlling risk.",
    choices: ["Defense", "Transfer", "Mitigation", "Acceptance"],
    correct_answer: "Defense",
    reference: "Week8_Risk_Management_B - pg 20",
  },
  {
    question:
      "Which of the following is NOT one of the three common methods of the defense strategy?",
    choices: [
      "Risk assessment",
      "Application of policy",
      "Education and training",
      "Application of technology",
    ],
    correct_answer: "Risk assessment",
    reference: "Week8_Risk_Management_B - pg 20",
  },
  {
    question:
      "Establishing security policies, guidelines, and procedures to govern how systems, networks, and data are protected.",
    choices: [
      "Risk assessment",
      "Application of policy",
      "Education and training",
      "Application of technology",
    ],
    correct_answer: "Application of policy",
    reference: "Week8_Risk_Management_B - pg 20",
  },
  {
    question:
      "Ensuring that employees, users, and stakeholders are aware of security risks, best practices, and organizational policies.",
    choices: [
      "Risk assessment",
      "Application of policy",
      "Education and training",
      "Application of technology",
    ],
    correct_answer: "Education and training",
    reference: "Week8_Risk_Management_B - pg 20",
  },
  {
    question:
      "Implementing security tools and technologies such as firewalls, encryption, intrusion detection systems, and multi-factor authentication to safeguard systems and data",
    choices: [
      "Risk assessment",
      "Application of policy",
      "Education and training",
      "Application of technology",
    ],
    correct_answer: "Application of technology",
    reference: "Week8_Risk_Management_B - pg 20",
  },
  {
    question:
      "The ___ control strategy attempts to shift risk to other assets, other processes, or other organizations.",
    choices: ["Transfer", "Defense", "Mitigation", "Acceptance"],
    correct_answer: "Transfer",
    reference: "Week8_Risk_Management_B - pg 21",
  },
  {
    question:
      "The ___ control strategy attempts to reduce the impact of an attack rather than reduce the success of the attack itself.",
    choices: ["Mitigation", "Defense", "Transfer", "Acceptance"],
    correct_answer: "Mitigation",
    reference: "Week8_Risk_Management_B - pg 22",
  },
  {
    question:
      "Which of the following is NOT one of the three types of contingency plans used in the mitigation control strategy?",
    choices: [
      "Strategic Recovery (SR) plan",
      "Incident Response (IR) plan",
      "Disaster Recovery (DR) plan",
      "Business Continuity (BC) plan",
    ],
    correct_answer: "Strategic Recovery (SR) plan",
    reference: "Week8_Risk_Management_B - pg 22 and 23",
  },
  {
    question:
      "The actions an organization can and should take while an incident is in progress.",
    choices: [
      "Strategic Recovery (SR) plan",
      "Incident Response (IR) plan",
      "Disaster Recovery (DR) plan",
      "Business Continuity (BC) plan",
    ],
    correct_answer: "Incident Response (IR) plan",
    reference: "Week8_Risk_Management_B - pg 23",
  },
  {
    question:
      "includes all preparations for the recovery process, strategies to limit losses during a disaster, and detailed steps to follow in the aftermath.",
    choices: [
      "Strategic Recovery (SR) plan",
      "Incident Response (IR) plan",
      "Disaster Recovery (DR) plan",
      "Business Continuity (BC) plan",
    ],
    correct_answer: "Disaster Recovery (DR) plan",
    reference: "Week8_Risk_Management_B - pg 23",
  },
  {
    question:
      "includes the steps necessary to ensure the continuation of the organization when the disaster’s scope or scale exceeds the ability of the DR plan to restore operations, usually through relocation of critical business functions to an alternate location.",
    choices: [
      "Strategic Recovery (SR) plan",
      "Incident Response (IR) plan",
      "Disaster Recovery (DR) plan",
      "Business Continuity (BC) plan",
    ],
    correct_answer: "Business Continuity (BC) plan",
    reference: "Week8_Risk_Management_B - pg 23",
  },
  {
    question:
      "The ___ control strategy is the choice to do nothing more to protect a vulnerability based on the current residual risk and the organization's risk appetite.",
    choices: ["Acceptance", "Defense", "Transfer", "Mitigation"],
    correct_answer: "Acceptance",
    reference: "Week8_Risk_Management_B - pg 24",
  },
  {
    question:
      "Single Loss Expectancy (SLE) is determined by multiplying the ___ and asset value (AV).",
    choices: [
      "Exposure factor (EF)",
      "Annualized rate of occurrence (ARO)",
      "Loss frequency",
      "Loss magnitude",
    ],
    correct_answer: "Exposure factor (EF)",
    reference: "Week8_Risk_Management_B - pg 26",
  },
  {
    question:
      "Annualized Loss Expectancy (ALE) is calculated by combining ___ and ARO.",
    choices: ["SLE", "EF", "AV", "CBA"],
    correct_answer: "SLE",
    reference: "Week8_Risk_Management_B - pg 26",
  },
  {
    question: "The formula for Cost-Benefit Analysis (CBA) is ___.",
    choices: [
      "CBA = ALE(prior) − ALE(post) − ACS",
      "CBA = ALE(prior) + ALE(post) − ACS",
      "CBA = SLE × ARO − ACS",
      "CBA = AV × EF − ACS",
    ],
    correct_answer: "CBA = ALE(prior) − ALE(post) − ACS",
    reference: "Week8_Risk_Management_B - pg 27",
  },
  {
    question:
      "An approach that attempts to assign absolute numerical measures to risk assessment is known as ___.",
    choices: [
      "Quantitative assessment",
      "Qualitative assessment",
      "Baseline assessment",
      "Benchmark assessment",
    ],
    correct_answer: "Quantitative assessment",
    reference: "Week8_Risk_Management_B - pg 32",
  },
  {
    question:
      "An asset valuation approach that uses categorical or non-numeric values rather than absolute numerical measures is called ___.",
    choices: [
      "Qualitative assessment",
      "Quantitative assessment",
      "Baseline assessment",
      "Benchmark assessment",
    ],
    correct_answer: "Qualitative assessment",
    reference: "Week8_Risk_Management_B - pg 32",
  },
  {
    question: "In the DREAD model, the D stands for ___.",
    choices: ["Damage", "Defense", "Dedma", "Denial"],
    correct_answer: "Damage",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question: "In the DREAD model, the R stands for ___.",
    choices: ["Reproducibility", "Risk", "Relapse", "Resilience"],
    correct_answer: "Reproducibility",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question: "In the DREAD model, the E stands for ___.",
    choices: ["Exploitability", "Exposure", "Eminem", "Evaluation"],
    correct_answer: "Exploitability",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question: "In the DREAD model, the A stands for ___.",
    choices: [
      "Affected Users",
      "Attack Surface",
      "Aasa pa ba ako?",
      "Asset Value",
    ],
    correct_answer: "Affected Users",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question: "In the DREAD model, the last D stands for ___.",
    choices: ["Discoverability", "Damage", "Defense", "Di ba tayo pwede?"],
    correct_answer: "Discoverability",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question:
      'In the DREAD model, "How bad would an attack be?" refers to ___.',
    choices: ["Damage", "Reproducibility", "Exploitability", "Discoverability"],
    correct_answer: "Damage",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question:
      'In the DREAD model, "How easy is it to reproduce the attack?" refers to ___.',
    choices: ["Reproducibility", "Exploitability", "Discoverability", "Damage"],
    correct_answer: "Reproducibility",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question:
      'In the DREAD model, "How much work is it to launch the attack?" refers to ___.',
    choices: ["Exploitability", "Reproducibility", "Discoverability", "Damage"],
    correct_answer: "Exploitability",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question:
      'In the DREAD model, "How many people will be impacted?" refers to ___.',
    choices: ["Affected Users", "Damage", "Exploitability", "Discoverability"],
    correct_answer: "Affected Users",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question:
      'In the DREAD model, "How easy is it to discover the threat?" refers to ___.',
    choices: [
      "Discoverability",
      "Exploitability",
      "Reproducibility",
      "Affected Users",
    ],
    correct_answer: "Discoverability",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question: "Which of the following is NOT a component of the DREAD model?",
    choices: ["Detectability", "Damage", "Reproducibility", "Exploitability"],
    correct_answer: "Detectability",
    reference: "Week8_Risk_Management_B - pg 35",
  },
  {
    question: "In the DREAD model, A risk rating of 12-15 is considered ___.",
    choices: ["High", "Medium", "Low", "Critical"],
    correct_answer: "High",
    reference: "Week8_Risk_Management_B - pg 36",
  },
  {
    question: "In the DREAD model, a risk rating of 8-11 is considered ___.",
    choices: ["Medium", "High", "Low", "Critical"],
    correct_answer: "Medium",
    reference: "Week8_Risk_Management_B - pg 36",
  },
  {
    question: "In the DREAD model, a risk rating of 5-7 is considered ___.",
    choices: ["Low", "Medium", "High", "Minimal"],
    correct_answer: "Low",
    reference: "Week8_Risk_Management_B - pg 36",
  },
  {
    question:
      "In quantitative risk analysis, Asset Value (AV) is described as ___.",
    choices: [
      "Value of the asset",
      "Percentage of asset value lost",
      "Cost of one loss",
      "Cost of losses per year",
    ],
    correct_answer: "Value of the asset",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question:
      "In quantitative risk analysis, Exposure Factor (EF) is described as ___.",
    choices: [
      "Percentage of asset value lost",
      "Value of the asset",
      "Cost of one loss",
      "Number of losses per year",
    ],
    correct_answer: "Percentage of asset value lost",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question:
      "In quantitative risk analysis, Single-Loss Expectancy (SLE) is described as ___.",
    choices: [
      "Cost of one loss",
      "Cost of losses per year",
      "Percentage of asset value lost",
      "Number of losses per year",
    ],
    correct_answer: "Cost of one loss",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question:
      "In quantitative risk analysis, Annual Rate of Occurrence (ARO) is described as ___.",
    choices: [
      "Number of losses per year",
      "Cost of losses per year",
      "Cost of one loss",
      "Percentage of asset value lost",
    ],
    correct_answer: "Number of losses per year",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question:
      "In quantitative risk analysis, Annualized Loss Expectancy (ALE) is described as ___.",
    choices: [
      "Cost of losses per year",
      "Number of losses per year",
      "Cost of one loss",
      "Value of the asset",
    ],
    correct_answer: "Cost of losses per year",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question: "Single-Loss Expectancy (SLE) = ___",
    choices: ["AV × EF", "SLE × ARO", "ALE × ARO", "AV × ARO"],
    correct_answer: "AV × EF",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question: "Annualized Loss Expectancy (ALE) = ___",
    choices: ["SLE × ARO", "AV × EF", "AV × ARO", "EF × ARO"],
    correct_answer: "SLE × ARO",
    reference: "Week8_Risk_Management_B - pg 37",
  },
  {
    question:
      "___ is the percentage of asset loss caused by an identified threat, ranging from 0% to 100%.",
    choices: [
      "Exposure Factor (EF)",
      "Single Loss Expectancy (SLE)",
      "Annualized Rate of Occurrence (ARO)",
      "Annualized Loss Expectancy (ALE)",
    ],
    correct_answer: "Exposure Factor (EF)",
    reference: "Week8_Risk_Management_B - pg 38",
  },
  {
    question: "___ is calculated as Asset Value × Exposure Factor.",
    choices: [
      "Single Loss Expectancy (SLE)",
      "Annualized Loss Expectancy (ALE)",
      "Cost-Benefit Analysis (CBA)",
      "Annualized Rate of Occurrence (ARO)",
    ],
    correct_answer: "Single Loss Expectancy (SLE)",
    reference: "Week8_Risk_Management_B - pg 38",
  },
  {
    question:
      "___ is the estimated frequency a threat will occur within a year. A threat occurring one time every 10 years has a value of 0.1.",
    choices: [
      "Annualized Rate of Occurrence (ARO)",
      "Exposure Factor (EF)",
      "Single Loss Expectancy (SLE)",
      "Annualized Loss Expectancy (ALE)",
    ],
    correct_answer: "Annualized Rate of Occurrence (ARO)",
    reference: "Week8_Risk_Management_B - pg 38",
  },
  {
    question:
      "___ is calculated as Single Loss Expectancy × Annualized Rate of Occurrence.",
    choices: [
      "Annualized Loss Expectancy (ALE)",
      "Single Loss Expectancy (SLE)",
      "Cost-Benefit Analysis (CBA)",
      "Exposure Factor (EF)",
    ],
    correct_answer: "Annualized Loss Expectancy (ALE)",
    reference: "Week8_Risk_Management_B - pg 38",
  },
  {
    question:
      "involves seeking out and studying practices used in other organizations that produce results you would like to duplicate in your organization.",
    choices: [
      "Benchmarking",
      "Baselining",
      "Best practices",
      "Risk assessment",
    ],
    correct_answer: "Benchmarking",
    reference: "Week8_Risk_Management_B - pg 40",
  },
  {
    question:
      "refers to the minimum security measures that an organization must implement to protect sensitive information and systems.",
    choices: ["Liability", "Due care", "Due diligence", "Compliance"],
    correct_answer: "Due care",
    reference: "Week8_Risk_Management_B - pg 42 notes",
  },
  {
    question:
      "involves the ongoing effort to maintain, update, and improve security measures to stay ahead of evolving threats.",
    choices: ["Liability", "Due care", "Due diligence", "Compliance"],
    correct_answer: "Due diligence",
    reference: "Week8_Risk_Management_B - pg 42 notes",
  },
  {
    question:
      "the comparison of past security activities and events against the organization's current performance.",
    choices: [
      "Baselining",
      "Benchmarking",
      "Best practices",
      "Risk assessment",
    ],
    correct_answer: "Baselining",
    reference: "Week8_Risk_Management_B - pg 49",
  },
  {
    question:
      "___ examines how the proposed control must contribute to the organization's strategic objectives.",
    choices: [
      "Organizational feasibility",
      "Operational feasibility",
      "Technical feasibility",
      "Political feasibility",
    ],
    correct_answer: "Organizational feasibility",
    reference: "Week8_Risk_Management_B - pg 50",
  },
  {
    question:
      "___, also known as behavioral feasibility, measures employees' acceptance of proposed changes.",
    choices: [
      "Operational feasibility",
      "Organizational feasibility",
      "Technical feasibility",
      "Political feasibility",
    ],
    correct_answer: "Operational feasibility",
    reference: "Week8_Risk_Management_B - pg 51",
  },
  {
    question:
      "Which of the following is NOT one of the three steps to promote user involvement in operational feasibility?",
    choices: ["Enforce", "Communicate", "Educate", "Involve"],
    correct_answer: "Enforce",
    reference: "Week8_Risk_Management_B - pg 51",
  },
  {
    question:
      "___ is a series of documented processes that define policies and procedures around the implementation and ongoing management of information security controls.",
    choices: [
      "Information security controls",
      "Financial controls",
      "IT security framework",
      "Marketing strategies",
    ],
    correct_answer: "IT security framework",
    reference: "Week8_Risk_Management_B - pg 55",
  },
  {
    question:
      "The ___ was developed by the International Organization for Standardization and is a flexible information security framework that can be applied to all types and sizes of organizations.",
    choices: [
      "ISO 27000 Series",
      "NIST SP 800 Series",
      "COBIT",
      "CIS Controls",
    ],
    correct_answer: "ISO 27000 Series",
    reference: "Week8_Risk_Management_B - pg 58",
  },
  {
    question:
      "The ISO 27000 Series has ___ standards covering a broad spectrum of information security issues.",
    choices: ["60", "40", "80", "100"],
    correct_answer: "60",
    reference: "Week8_Risk_Management_B - pg 59",
  },
  {
    question: "ISO ___ addresses cloud computing.",
    choices: ["27018", "27031", "27037", "27040"],
    correct_answer: "27018",
    reference: "Week8_Risk_Management_B - pg 59",
  },
  {
    question:
      "ISO ___ provides guidance on IT disaster recovery programs and related activities.",
    choices: ["27031", "27018", "27037", "27799"],
    correct_answer: "27031",
    reference: "Week8_Risk_Management_B - pg 59",
  },
  {
    question:
      "ISO ___ addresses the collection and protection of digital evidence.",
    choices: ["27037", "27018", "27031", "27040"],
    correct_answer: "27037",
    reference: "Week8_Risk_Management_B - pg 59",
  },
  {
    question: "ISO ___ addresses storage security.",
    choices: ["27040", "27018", "27031", "27037"],
    correct_answer: "27040",
    reference: "Week8_Risk_Management_B - pg 59",
  },
  {
    question:
      "ISO ___ defines information security in healthcare, which is useful for companies that require HIPAA compliance.",
    choices: ["27799", "27018", "27037", "27040"],
    correct_answer: "27799",
    reference: "Week8_Risk_Management_B - pg 59",
  },
  {
    question:
      "developed an extensive library of IT standards, many of which focus on information security.",
    choices: ["NIST", "DLSU", "ISO", "HITRUST"],
    correct_answer: "NIST",
    reference: "Week8_Risk_Management_B - pg 60",
  },
  {
    question:
      "___ is the information security benchmark for U.S. government agencies and is widely used in the private sector.",
    choices: ["NIST SP 800-53", "ISO 27001", "NIST SP 800-171", "HITRUST"],
    correct_answer: "NIST SP 800-53",
    reference: "Week8_Risk_Management_B - pg 60",
  },
  {
    question:
      "___ has gained popularity due to requirements set by the U.S. Department of Defense regarding contractor compliance with security frameworks.",
    choices: ["NIST SP 800-53", "ISO 27001", "NIST SP 800-171", "HITRUST"],
    correct_answer: "NIST SP 800-171",
    reference: "Week8_Risk_Management_B - pg 60",
  },
  {
    question:
      "was developed to address U.S. critical infrastructure, including energy production, water supplies, food supplies, communications, healthcare delivery and transportation.",
    choices: ["NIST CSF", "COBIT", "GDPR", "HITRUST"],
    correct_answer: "NIST CSF",
    reference: "Week8_Risk_Management_B - pg 61",
  },
  {
    question:
      "a set of guides that complement the NIST SP 800 Series of standards and frameworks",
    choices: ["NIST SP 1800 Series", "ISO 27001", "NIST SP 800-171", "HITRUST"],
    correct_answer: "NIST SP 800-171",
    reference: "Week8_Risk_Management_B - pg 60",
  },
  {
    question:
      "___ was developed in the mid-1990s by ISACA and is the most used framework to achieve Sarbanes-Oxley compliance.",
    choices: ["COBIT", "ISO 27000", "NIST SP 800-53", "CIS Controls"],
    correct_answer: "COBIT",
    reference: "Week8_Risk_Management_B - pg 62",
  },
  {
    question:
      "The ___, formerly the SANS Top 20, lists technical security and operational controls that can be applied to any environment.",
    choices: [
      "Center for Internet Security (CIS) Critical Security Controls",
      "NIST SP 800-53",
      "COBIT",
      "HITRUST",
    ],
    correct_answer:
      "Center for Internet Security (CIS) Critical Security Controls",
    reference: "Week8_Risk_Management_B - pg 63",
  },
  {
    question:
      "includes risk analysis and risk management frameworks, along with operational requirements.",
    choices: [
      "Center for Internet Security (CIS) Critical Security Controls",
      "NIST SP 1800 Series ",
      "COBIT 2019",
      "HITRUST Common Security Framework",
    ],
    correct_answer: "HITRUST Common Security Framework",
    reference: "Week8_Risk_Management_B - pg 63",
  },
  {
    question:
      "___ is a framework of security requirements that global organizations must implement to protect the security and privacy of EU citizens' personal information.",
    choices: ["GDPR", "COBIT", "HITRUST", "ISO 27000"],
    correct_answer: "GDPR",
    reference: "Week8_Risk_Management_B - pg 64",
  },
  {
    question:
      "___ is a joint initiative of five professional organizations, with its 2013 framework covering internal controls and its 2017 framework covering risk management.",
    choices: ["COSO", "COBIT", "NIST", "CIS"],
    correct_answer: "COSO",
    reference: "Week8_Risk_Management_B - pg 64",
  },
];

// ===== State Variables =====
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // { question, userAnswer, correctAnswer, isCorrect, reference }

// ===== DOM Elements =====
const menuScreen = document.getElementById("menu-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("start-btn");
const questionSlider = document.getElementById("question-slider");
const sliderValue = document.getElementById("slider-value");
const nextBtn = document.getElementById("next-btn");
const retakeBtn = document.getElementById("retake-btn");

const questionCounter = document.getElementById("question-counter");
const scoreTracker = document.getElementById("score-tracker");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices-container");
const feedback = document.getElementById("feedback");
const feedbackText = document.getElementById("feedback-text");
const referenceText = document.getElementById("reference-text");

const finalPercentage = document.getElementById("final-percentage");
const finalScore = document.getElementById("final-score");
const resultRemark = document.getElementById("result-remark");
const correctCount = document.getElementById("correct-count");
const wrongCount = document.getElementById("wrong-count");
const totalCount = document.getElementById("total-count");
const reviewContainer = document.getElementById("review-container");

// ===== Utility Functions =====
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showScreen(screen) {
  menuScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultsScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

// ===== Initialize Slider =====
function initSlider() {
  const total = questions.length;
  questionSlider.min = 10;
  questionSlider.max = total;
  questionSlider.value = 30;
  updateSliderLabel(30, total);
}

function updateSliderLabel(value, total) {
  sliderValue.textContent =
    parseInt(value) === total ? `All (${total})` : value;
}

questionSlider.addEventListener("input", () => {
  updateSliderLabel(questionSlider.value, questions.length);
});

initSlider();

// ===== Start Exam =====
function startExam() {
  const numItems = parseInt(questionSlider.value);
  shuffledQuestions = shuffleArray(questions).slice(0, numItems);
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  showScreen(quizScreen);
  loadQuestion();
}

// ===== Load Question =====
function loadQuestion() {
  const q = shuffledQuestions[currentQuestionIndex];
  const total = shuffledQuestions.length;

  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
  scoreTracker.textContent = `Score: ${score}`;
  progressBar.style.width = `${(currentQuestionIndex / total) * 100}%`;

  questionText.textContent = q.question;

  // Clear previous
  choicesContainer.innerHTML = "";
  feedback.classList.add("hidden");
  feedback.classList.remove("correct-feedback", "wrong-feedback");
  nextBtn.classList.add("hidden");

  // Shuffle choices
  const shuffledChoices = shuffleArray(q.choices);

  shuffledChoices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.classList.add("choice-btn");
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(btn, choice, q));
    choicesContainer.appendChild(btn);
  });
}

// ===== Handle Answer Selection =====
function selectAnswer(selectedBtn, selectedAnswer, questionObj) {
  const allBtns = choicesContainer.querySelectorAll(".choice-btn");
  const isCorrect = selectedAnswer === questionObj.correct_answer;

  // Disable all buttons
  allBtns.forEach((btn) => {
    btn.classList.add("disabled");
    if (btn.textContent === questionObj.correct_answer) {
      btn.classList.add("correct");
    }
  });

  if (isCorrect) {
    score++;
    selectedBtn.classList.add("correct");
    feedback.classList.remove("hidden", "wrong-feedback");
    feedback.classList.add("correct-feedback");
    feedbackText.textContent = "✓ Correct!";
  } else {
    selectedBtn.classList.add("wrong");
    feedback.classList.remove("hidden", "correct-feedback");
    feedback.classList.add("wrong-feedback");
    feedbackText.textContent = `✗ Wrong!The correct answer is: ${questionObj.correct_answer}`;
  }

  referenceText.textContent = `Reference: ${questionObj.reference}`;

  // Save answer
  userAnswers.push({
    question: questionObj.question,
    userAnswer: selectedAnswer,
    correctAnswer: questionObj.correct_answer,
    isCorrect: isCorrect,
    reference: questionObj.reference,
  });

  // Update score display
  scoreTracker.textContent = `Score: ${score}`;

  // Show next button or finish
  if (currentQuestionIndex < shuffledQuestions.length - 1) {
    nextBtn.textContent = "Next Question";
  } else {
    nextBtn.textContent = "View Results";
  }
  nextBtn.classList.remove("hidden");
}

// ===== Next Question =====
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// ===== Show Results =====
function showResults() {
  showScreen(resultsScreen);

  const total = shuffledQuestions.length;
  const wrong = total - score;
  const percentage = Math.round((score / total) * 100);

  // Update progress bar to 100%
  progressBar.style.width = "100%";

  finalPercentage.textContent = `${percentage}%`;
  finalScore.textContent = `${score} out of ${total} correct`;
  correctCount.textContent = score;
  wrongCount.textContent = wrong;
  totalCount.textContent = total;

  // Remark
  let remark = "";
  let remarkColor = "";
  if (percentage === 100) {
    remark = "Sobrang sarap mo";
    remarkColor = "#2E7D32";
  } else if (percentage >= 80) {
    remark = "Galing mo talaga";
    remarkColor = "#2E7D32";
  } else if (percentage >= 60) {
    remark = "Nice";
    remarkColor = "#F57F17";
  } else if (percentage >= 40) {
    remark = "Review review din";
    remarkColor = "#E65100";
  } else {
    remark = "HAHAHAHAHAHAHAHAHA";
    remarkColor = "#C62828";
  }
  resultRemark.textContent = remark;
  resultRemark.style.color = remarkColor;

  // Score circle border color
  const circle = document.querySelector(".score-circle");
  if (percentage >= 60) {
    circle.style.borderColor = "#2E7D32";
    finalPercentage.style.color = "#2E7D32";
  } else {
    circle.style.borderColor = "#C62828";
    finalPercentage.style.color = "#C62828";
  }

  // Build review
  reviewContainer.innerHTML = "";
  userAnswers.forEach((ans, index) => {
    const div = document.createElement("div");
    div.classList.add(
      "review-item",
      ans.isCorrect ? "review-correct" : "review-wrong",
    );

    div.innerHTML = `
            <p class="review-question">${index + 1}. ${ans.question}</p>
            <p class="review-answer">Your answer: ${ans.userAnswer}</p>
            ${!ans.isCorrect ? `<p class="review-answer" style="color: var(--correct-green);">Correct answer: ${ans.correctAnswer}</p>` : ""}
            <p class="review-reference">${ans.reference}</p>
        `;

    reviewContainer.appendChild(div);
  });
}

// ===== Event Listeners =====
startBtn.addEventListener("click", startExam);
nextBtn.addEventListener("click", nextQuestion);
retakeBtn.addEventListener("click", () => {
  initSlider();
  showScreen(menuScreen);
});
