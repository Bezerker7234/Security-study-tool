# Security+ Practice Test A — Correct Questions (Review Deck)

- **Course:** Security+ Deep Dive: Labs, Forensics & Compliance
- **Test:** Practice Test A (`57` Correct out of `90` total items; study list items are in [missed-questions.md](missed-questions.md))
- **How to use this file:** Questions are grouped by **CompTIA Exam Domain** with answers hidden inside collapsible toggles so you can quiz yourself and flag any lucky guesses (`[x]`) to add to `missed-questions.md`.

## Contents by Exam Domain

- [1. General Security Concepts](#1-general-security-concepts) (**10 items**: 10, 14, 15, 17, 23, 24, 45, 73, 76, 78)
- [2. Threats, Vulnerabilities, and Mitigations](#2-threats-vulnerabilities-and-mitigations) (**11 items**: 18, 27, 32, 38, 46, 47, 57, 72, 79, 85, 87)
- [3. Security Architecture](#3-security-architecture) (**9 items**: 20, 28, 35, 63, 74, 75, 80, 84, 89)
- [4. Security Operations](#4-security-operations) (**14 items**: 7, 8, 12, 39, 40, 41, 50, 51, 53, 60, 61, 66, 69, 90)
- [5. Security Program Management and Oversight](#5-security-program-management-and-oversight) (**13 items**: 4, 13, 22, 25, 29, 33, 42, 44, 49, 59, 65, 71, 77)

---

## 1. General Security Concepts

### Item 10 (of 90) — Today's Security Professional — Implementing Security Controls

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.1. Compare and contrast various types of security controls.

Arthur is evaluating the security of his organization’s datacenters and notices that there is a hole in the barbed wire fence protecting the facility. What type of control flaw has Arthur identified?

- **A.** Corrective
- **B.** Detective
- **C.** Physical
- **D.** Compensating

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Physical

**Explanation:** Answer C is correct. A fence is an example of physical control. Arthur has identified a deficiency in physical control that may be remediated by repairing the fence. Detective control helps pinpoint errors after an event has taken place. Corrective controls make up for errors and help restore functions. A compensating control is an alternative method with which to implement an alternative substitute control in place of a complicated one that would take longer to implement.

</details>

### Item 14 (of 90) — Resilience and Physical Security — Physical Security Controls

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.2. Summarize fundamental security concepts.

Rachel is designing the physical security controls for her organization’s new building. She would like to ensure that the front doors are protected from a vehicle being used to ram through them. Which physical security control can Rachel effectively utilize?

- **A.** Bollards
- **B.** Fences
- **C.** Moats
- **D.** Walls

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Bollards

**Explanation:** Answer A is correct. Bollards are pillars or other structures placed in designated locations to prevent vehicles from passing through an area. Many bollards look like metal poles, concrete pillars, planters, large boulders, and other structures can also serve as bollards. A moat is not a typical security control unless your organization has a castle, and walls and fences are more frequently used to prevent access by people.

</details>

### Item 15 (of 90) — Cryptography and the PKI — Digital Signatures

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.4. Explain the importance of using appropriate cryptographic solutions.

Chloe received a digitally signed message from Samuel and would like to verify the digital signature. What key should she use to perform this verification?

- **A.** Chloe’s public key
- **B.** Chloe’s private key
- **C.** Samuel’s public key
- **D.** Samuel’s private key

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Samuel’s public key

**Explanation:** Answer C is correct. The recipient of a digitally signed message may verify the digital signature by decrypting it with the public key of the individual who signed the message.

</details>

### Item 17 (of 90) — Endpoint Security — Protecting Endpoints

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.4. Explain the importance of using appropriate cryptographic solutions.

Walter wants to implement a trusted boot and knows that he needs to make sure that his workstations and laptops have the appropriate hardware to support it. What hardware should he ensure is built into the systems he is purchasing?

- **A.** IPS
- **B.** HSM
- **C.** TPM
- **D.** NGFW

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. TPM

**Explanation:** Answer C is correct. A Trusted Platform Module (TPM) is used by UEFI as part of the boot process to validate the boot objects and programs or to document what is started so that boot attestation can occur. A hardware security module (HSM) is used to create, store, and manage encryption keys and certificates. An intrusion prevention system (IPS) and a next-generation firewall (NGFW) are both network security devices.

</details>

### Item 23 (of 90) — Today's Security Professional — Implementing Security Controls

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.1. Compare and contrast various types of security controls.

Caleb is developing the architecture for a new data loss prevention system that his organization will use to prevent the exfiltration of sensitive information over the network. What category of control is Caleb implementing?

- **A.** Operational
- **B.** Technical
- **C.** Managerial
- **D.** Detective

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Technical

**Explanation:** Answer B is correct. The control categories are technical, operational, managerial, and physical. Data loss prevention systems use technology to achieve security control objectives and are, therefore, technical controls.

</details>

### Item 24 (of 90) — Today's Security Professional — Data Protection

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objectives:**
  - 1. General Security Concepts — 1.4. Explain the importance of using appropriate cryptographic solutions.
  - 3. Security Architecture — 3.3. Compare and contrast concepts and strategies to protect data.

Evan recently verified that the cash registers in his retail stores are printing only the last four digits of credit card numbers on receipts, replacing all the other digits with asterisks. The receipt does contain the customer’s name and signature. What type of control has he implemented?

- **A.** Tokenization
- **B.** Masking
- **C.** Deidentification
- **D.** Purging

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Masking

**Explanation:** Answer B is correct. This is an example of data masking, removing enough digits from sensitive information to render it nonsensitive. Tokenization would replace the existing number with an unrelated number. Purging would remove the data completely. The data is not deidentified because the customer’s name appears on the receipt.

</details>

### Item 45 (of 90) — Network Security — Designing Secure Networks

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.2. Summarize fundamental security concepts.

Audrey has configured an unused network segment at her company to appear to be vulnerable and has added instrumentation and data-gathering capabilities so that she can observe and analyze what attackers do while attempting to exploit that network. What type of environment has she set up?

- **A.** A honeynet
- **B.** A black hole
- **C.** A honeypot
- **D.** A tarpit

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. A honeynet

**Explanation:** Answer A is correct. A honeynet is a network that is built to have intentional vulnerabilities that will attract attackers whose actions can then be recorded and studied. A honeypot is a system or device configured in a similar way. A black hole is a network location where traffic is sent that will not be further forwarded. A tarpit is a system configured to slow down attackers.

</details>

### Item 73 (of 90) — Cryptography and the PKI — Emerging Issues in Cryptography

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.4. Explain the importance of using appropriate cryptographic solutions.

What emerging cryptographic technology is commonly used to create a distributed and immutable public ledger?

- **A.** Blockchain
- **B.** Quantum computing
- **C.** Perfect forward secrecy
- **D.** Homomorphic encryption

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Blockchain

**Explanation:** Answer A is correct. The blockchain is, in its simplest description, a distributed and immutable public ledger. This means that it can store records in a way that distributes those records among many different systems located around the world and does so in a manner that prevents anyone from tampering with those records. The blockchain creates a data store that nobody can tamper with or destroy.

</details>

### Item 76 (of 90) — Today's Security Professional — Cybersecurity Objectives

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.2. Summarize fundamental security concepts.

Alan is investigating a security incident where the attackers shut down his organization’s database server. They do not appear to have actually gained access to the system but shut it down using some type of remote exploit. What principle of cybersecurity was most directly violated during this incident?

- **A.** Nonrepudiation
- **B.** Availability
- **C.** Confidentiality
- **D.** Integrity

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Availability

**Explanation:** Answer B is correct. This is an example of an availability breach. By shutting down the database server, the attackers were able to deny authorized users access to the server. Confidentiality was not compromised as data was not accessed. And since data was not accessed, it was not changed either, keeping data integrity intact. Nonrepudiation does not play a role in this scenario since we are not concerned with proving the data source identity to a recipient.

</details>

### Item 78 (of 90) — Today's Security Professional — Cybersecurity Objectives

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 1. General Security Concepts — 1.2. Summarize fundamental security concepts.

Lydia is applying a digital signature to a contract so that the recipient can prove that she agreed to its terms. What goal of cryptography most directly describes Lydia’s actions?

- **A.** Integrity
- **B.** Confidentiality
- **C.** Nonrepudiation
- **D.** Authentication

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Nonrepudiation

**Explanation:** Answer C is correct. Nonrepudiation ensures that individuals can prove to a third party that a message came from its purported sender. Although Lydia may also achieve other goals with her approach, this goal is her stated intention.

</details>

---

## 2. Threats, Vulnerabilities, and Mitigations

### Item 18 (of 90) — Malicious Code — Malware

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.4. Given a scenario, analyze indicators of malicious activity.

One of Julian’s staff members has malware on their PC. They claim that they downloaded only a spreadsheet tool and not malware. What type of malware have they encountered if the malware was designed to look legitimate but was actually malicious?

- **A.** Trojan
- **B.** Virus
- **C.** Worm
- **D.** Rootkit

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Trojan

**Explanation:** Answer A is correct. Trojans, or Trojan horses, are malware designed to appear legitimate but that are actually malicious. Viruses require human interaction to spread, whereas worms propagate on their own via networks, often targeting vulnerable services. Rootkits help attackers obtain and maintain persistent access to systems.

</details>

### Item 27 (of 90) — Cybersecurity Threat Landscape — Exploring Cybersecurity Threats

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.1. Compare and contrast common threat actors and motivations.

Which one of the following threat actors typically has the lowest level of sophistication?

- **A.** Nation-state
- **B.** Hacktivist
- **C.** Unskilled attacker
- **D.** Organized crime

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Unskilled attacker

**Explanation:** Answer C is correct. Unskilled attackers are unsophisticated by definition. They simply use tools that are available for download and lack technical expertise. The other attack sources listed here range in sophistication, but all are more sophisticated than unskilled attackers.

</details>

### Item 32 (of 90) — Cloud and Virtualization Security — Cloud Security Issues

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.3. Explain various types of vulnerabilities.

Colin is attempting to manage the cloud server instances used by his organization. They do not currently tag cloud resources with the identity of the responsible individual. What is the primary risk of not better controlling this situation?

- **A.** VM sprawl
- **B.** VM escaping
- **C.** Hypervisor breach
- **D.** Improper permissions

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. VM sprawl

**Explanation:** Answer A is correct. Virtual machine (VM) sprawl occurs when IaaS users create virtual service instances and then forget about them or abandon them, leaving them to accrue costs and accumulate security issues over time. Organizations should maintain instance awareness to avoid VM sprawl issues. VM escaping is where an attacker escapes the isolation of a virtual machine and gets access to the underlying operating system and other VMs on the same physical machine. Hypervisor breaches are cases where an attacker is able to compromise the hypervisor of a virtualization platform and gain access to the virtual machine and/or the underlying operating system. Improper permission settings occur when users receive privileges that are not necessary to carry out their job functions.

</details>

### Item 38 (of 90) — Network Security — Network Attacks

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.4. Given a scenario, analyze indicators of malicious activity.

Lucas wants to make users in his organization visit a different site than they intend to. To accomplish this, he falsifies DNS information in the local DNS server’s cache, causing systems that use that DNS server to get incorrect information. What term describes this attack?

- **A.** DNS poisoning
- **B.** Name overload
- **C.** ARP spoofing
- **D.** DNS phishing

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. DNS poisoning

**Explanation:** Answer A is correct. DNS poisoning attacks focus on falsifying DNS information that is then provided as the correct response to systems that rely on the poisoned DNS server. Since this information may be spread to other DNS servers that rely on the poisoned server, it can have a broad impact depending on the server that is poisoned. ARP spoofing involves responding to ARP requests with incorrect information, in essence, claiming to be a different system based on the hardware address of the spoofed system or device. DNS phishing and name overload are not common technical or security terms.

</details>

### Item 46 (of 90) — Social Engineering and Password Attacks — Social Engineering and Human Vectors

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.2. Explain common threat vectors and attack surfaces.

Nathan is conducting a penetration test and wants to social-engineer a staff member at his target organization to let him gain access to a building. He explains that he is there at the request of a senior manager and that he is late for a meeting with that manager, who is relying on him to be there. What social engineering principle is he using?

- **A.** Intimidation
- **B.** Authority
- **C.** Trust
- **D.** Urgency

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Urgency

**Explanation:** Answer D is correct. Nathan is using urgency. If he has expressed the fact that the person could lose their job if they didn’t let him in, he might intimidate them. If he had told them that he was an inspector or enforcement officer, he would have been using perceived authority. Finally, if he exploited their willingness to trust him, he would have used that trust as the foundation of his social engineering attack.

</details>

### Item 47 (of 90) — Application Security — Exploiting Authentication Vulnerabilities

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.4. Given a scenario, analyze indicators of malicious activity.

Brooke is concerned that a web application in her organization supports unvalidated redirects. Which one of the following approaches would minimize the risk of this attack?

- **A.** Encrypting session cookies
- **B.** Restricting redirects to her domain
- **C.** Implementing multifactor authentication
- **D.** Requiring HTTPS

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Restricting redirects to her domain

**Explanation:** Answer B is correct. Unvalidated redirects instruct a web application to direct users to an arbitrary site at the conclusion of their transaction. This approach is quite dangerous because it allows an attacker to send users to a malicious site through a legitimate site that they trust. Brooke should restrict redirects so that they only occur within her trusted domain(s).

</details>

### Item 57 (of 90) — Cloud and Virtualization Security — Virtualization

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.3. Explain various types of vulnerabilities.

What type of hypervisor requires that the platform operator routinely patch the host operating system?

- **A.** Type III
- **B.** Type IV
- **C.** Type I
- **D.** Type II

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Type II

**Explanation:** Answer D is correct. A Type II hypervisor is the only type of hypervisor that uses a host operating system. A Type I hypervisor, or bare-metal hypervisor, runs directly on top of the physical hardware. Type III and IV hypervisors do not exist.

</details>

### Item 72 (of 90) — Cybersecurity Threat Landscape — Exploring Cybersecurity Threats

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.1. Compare and contrast common threat actors and motivations.

Which one of the following threat actors is most likely to have access to a zero-day exploit?

- **A.** Nation-state
- **B.** Hacktivist
- **C.** Organized crime
- **D.** Unskilled attacker

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Nation-state

**Explanation:** Answer A is correct. Zero-day vulnerabilities are difficult to discover, and their use is the hallmark of sophisticated, well-resourced nation-state groups. It is far less likely that organized crime, a hacktivist, or an unskilled attacker would have access to a zero-day vulnerability.

</details>

### Item 79 (of 90) — Application Security — Exploiting Authorization Vulnerabilities

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.4. Given a scenario, analyze indicators of malicious activity.

Joel wants to conduct an offline brute-force attack against a Linux system. What file should he work to obtain a copy of?

- **A.** The /etc/passwd file
- **B.** John the Ripper
- **C.** He does not need a file; he can use SSH.
- **D.** The /etc/shadow file

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. The /etc/shadow file

**Explanation:** Answer D is correct. The /etc/shadow file contains password hashes for most modern Linux implementations, and Joel can then use a tool such as rainbow tables or John the Ripper to crack passwords. John itself is not a password file or repository, and /etc/passwd is a secure pointer to /etc/shadow and does not actually contain useful information. Finally, an offline password attack implies an activity that does not take place over the network, so SSH is not a valid answer.

</details>

### Item 85 (of 90) — Security Governance and Compliance — Personnel Management

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.5. Explain the purpose of mitigation techniques used to secure the enterprise.

Neil is designing an authorization scheme for his organization’s deployment of a new accounting system. He is considering putting a control in place that would require that two accountants approve any payment request over $100,000. What security principle is Neil seeking to enforce?

- **A.** Separation of duties
- **B.** Two-person integrity control
- **C.** Security through obscurity
- **D.** Least privilege

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Two-person integrity control

**Explanation:** Answer B is correct. It is sometimes difficult to distinguish between cases of least privilege, separation of duties, and two-person integrity control. Least privilege means that an employee should have only the access rights necessary to perform their job. That is not the case in this scenario because accountants need to be able to approve payments. Separation of duties occurs when the same employee does not have permission to perform two different actions that, when combined, could undermine security. That is not the case here because both employees are performing the same action: approving the payment. Two-person integrity control occurs when two employees must jointly authorize the same action. That is the case in this scenario. Security through obscurity occurs when the security of a control depends on the secrecy of its mechanism.

</details>

### Item 87 (of 90) — Application Security — Exploiting Authorization Vulnerabilities

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 2. Threats, Vulnerabilities, and Mitigations — 2.4. Given a scenario, analyze indicators of malicious activity.

Which of the following is the act of increasing the level of access that an attacker has to a system?

- **A.** Privilege escalation
- **B.** Lateral movement
- **C.** Pivoting
- **D.** Persistence

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Privilege escalation

**Explanation:** Answer A is correct. Privilege escalation is the act of increasing the level of access that an attacker has to a system. It is a common exploit to launch after gaining initial access to a system in an attempt to gain administrative access (otherwise known as root or superuser access).

</details>

---

## 3. Security Architecture

### Item 20 (of 90) — Cloud and Virtualization Security — Cloud Infrastructure Components

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.1. Compare and contrast security implications of different architecture models.

Diane is migrating a system from an on-premises environment to an IaaS provider. The system is currently protected using network firewall rules that limit remote access. What cloud control can Diane use to achieve this same objective?

- **A.** Resource policy
- **B.** CASB
- **C.** HSM
- **D.** Security group

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Security group

**Explanation:** Answer D is correct. Security groups are used to limit network access to a server instance in the cloud. They are the equivalent of network firewall rules in an on-premises environment.

</details>

### Item 28 (of 90) — Today's Security Professional — Data Protection

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.3. Compare and contrast concepts and strategies to protect data.

What term best describes data that is in the memory of a computer system?

- **A.** Data in transit
- **B.** Data at rest
- **C.** Data in storage
- **D.** Data in use

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Data in use

**Explanation:** Answer D is correct. Data in processing, or data in use, is data that is actively in use by a computer system. Data being sent over a network is data in transit. Data at rest is stored data that resides on hard drives, on tapes, in the cloud, or on other storage media.

</details>

### Item 35 (of 90) — Network Security — Designing Secure Networks

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.2. Given a scenario, apply security principles to secure enterprise infrastructure.

In some encryption algorithms, an initial connection is set up using an asymmetric key pair. Immediately upon the establishment of that session, the two parties create a new symmetric key that is used for the remainder of the connection. What term best describes this type of symmetric key?

- **A.** One-time keys
- **B.** Ephemeral keys
- **C.** Private keys
- **D.** Public keys

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Ephemeral keys

**Explanation:** Answer B is correct. Ephemeral or short-lived keys are used with the key establishment. Public and private keys are part of that exchange. A one-time key is not an encryption term, but one-time pads are cryptographic ciphers that are used once and then discarded.

</details>

### Item 63 (of 90) — Cloud and Virtualization Security — Exploring the Cloud

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.1. Compare and contrast security implications of different architecture models.

Under the shared responsibility model, which component always remains the responsibility of the customer, regardless of the cloud service model used?

- **A.** Hardware
- **B.** Application
- **C.** Data
- **D.** Datacenter

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Data

**Explanation:** Answer C is correct. In the shared responsibility model for cloud computing, the customer always retains either full or partial responsibility for data security. Responsibility for hardware and physical data centers is the cloud provider’s responsibility under all models. Responsibility for applications is the customer’s responsibility under IaaS, the provider’s responsibility under SaaS, and a shared responsibility under PaaS.

</details>

### Item 74 (of 90) — Risk Management and Privacy — Privacy

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.3. Compare and contrast concepts and strategies to protect data.

Which of the following **best** describes why businesses classify their data and the implications for security controls?

- **A.** Data classification allows organizations to specify the necessary security controls to protect information based on its sensitivity, impacting the measures used to prevent unauthorized access.
- **B.** Data classification programs are solely used by government agencies to classify national security information, not utilized by businesses.
- **C.** Data classification primarily exists for businesses to categorize their marketing strategies.
- **D.** Data classification is an outdated system and no longer plays a role in modern data protection efforts.

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Data classification allows organizations to specify the necessary security controls to protect information based on its sensitivity, impacting the measures used to prevent unauthorized access.

**Explanation:** Answer A is correct. Organizations use data classification to categorize information based on its sensitivity, which directly informs the necessary security controls for protecting that information from unauthorized access. This process allows a systematic approach to protecting the most crucial data and minimizing potential damage from data breaches. Conversely, data classification isn’t a practice exclusive to business marketing strategies or to the U.S. government’s national security information, as it’s widely utilized across various sectors for diverse types of data. Moreover, far from being outdated, data classification remains a pivotal component of modern data protection strategies, continually evolving to meet the challenges posed by increasing amounts of data and advancing cyber threats.

</details>

### Item 75 (of 90) — Resilience and Physical Security — Resilience and Recovery in Security Architectures

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.4. Explain the importance of resilience and recovery in security architecture.

Oliver is a system administrator for a technology firm. His organization has high data modification and transaction rates. They need a RAID solution that offers high read speeds, has a fault tolerance for at least one disk failure, and does not require double the storage. Which RAID level should Oliver choose for his organization?

- **A.** RAID 0
- **B.** RAID 10
- **C.** RAID 5
- **D.** RAID 1

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. RAID 5

**Explanation:** Answer C is correct. Oliver should choose RAID 5. This RAID level stripes data across drives, with one drive used for parity (checksum) of the data. It offers high read speeds and can sustain a single drive failure without losing data, which aligns with the requirements of Oliver’s organization. It does not require double the storage, unlike RAID 1, which is a significant advantage in a high data transaction environment. RAID 0, while providing better I/O performance, is not fault-tolerant—all data is lost if a drive fails; hence, it is not suitable for Oliver’s requirements. RAID 10 is similar to RAID 5 but adds additional performance benefits. However, it does require double the storage of a non-RAID solution because it uses mirroring. Therefore, it does not meet Oliver’s requirements.

</details>

### Item 80 (of 90) — Wireless and Mobile Security — Building Secure Wireless Networks

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.3. Compare and contrast concepts and strategies to protect data.

Sonia wants to protect against credential theft and knows that there are detection settings that can help prevent the abuse of stolen credentials. What detection and prevention setting relies on geolocation to protect against malicious use of stolen credentials?

- **A.** Privilege escalation
- **B.** Time-of-check (TOC)/time-of-use (TOU)
- **C.** Time-based login
- **D.** Impossible travel time

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Impossible travel time

**Explanation:** Answer D is correct. Risky login detection schemes look at impossible travel times between geographic locations using GeoIP capabilities. This means that they can detect that a user cannot reasonably have logged in from a site in one location and then traveled to a second location and logged in there. Although VPN usage can cause issues with this, in general, this is a useful setting to avoid the use of stolen or shared credentials. Privilege escalation attacks attempt to use the rights of more privileged accounts, such as an administrator account. Time-of-check (TOC)/time-of-use (TOU) exploits are race conditions. Login time restriction is a setting used to prohibit users from logging in outside of specific hours but does not use geographic location.

</details>

### Item 84 (of 90) — Resilience and Physical Security — Resilience and Recovery in Security Architectures

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.4. Explain the importance of resilience and recovery in security architecture.

Sharon is the cybersecurity lead for a medium-sized company located in a hurricane-prone region. She’s been tasked with designing a plan to ensure the company’s systems remain available and functional, even during a natural disaster. What strategy should she prioritize to maximize resilience and support continuity of operations?

- **A.** Depend solely on uninterruptible power supply (UPS) systems for power-related contingencies.
- **B.** Establish backup datacenters at least 90 miles apart and in a non-hurricane-prone region.
- **C.** Use a highly sophisticated cryptographic solution for all systems.
- **D.** Store all company data on physical servers in a highly secure location.

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Establish backup datacenters at least 90 miles apart and in a non-hurricane-prone region.

**Explanation:** Answer B is correct. A resilient cybersecurity strategy would emphasize multiple distributed redundancies to prevent any single point of failure. Therefore, having backup datacenters located at least 90 miles apart and in a region not prone to hurricanes helps guard against geographically based disasters. Using a single data storage location or relying on a single cryptographic solution doesn’t provide this redundancy, making these strategies insufficient for maximizing resilience. Lastly, while UPS systems are essential for power continuity, they only provide backup power for short periods; thus, relying solely on them won’t fully address longer-term power outages or wider network and system failures.

</details>

### Item 89 (of 90) — Cloud and Virtualization Security — Cloud Security Issues

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 3. Security Architecture — 3.3. Compare and contrast concepts and strategies to protect data.

Gregory is concerned about the impact of overlapping international data protection laws on his company’s operations. What principle would best assist Gregory in assessing this situation?

- **A.** Sovereign immunity
- **B.** Supremacy
- **C.** Jurisprudence
- **D.** Data sovereignty

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Data sovereignty

**Explanation:** Answer D is correct. The principle of data sovereignty states that data is subject to the legal restrictions of any jurisdiction where it is collected, stored, or processed. Sovereign immunity, or crown immunity, is a legal doctrine whereby a sovereign or state cannot commit a legal wrong and is immune from civil suit or criminal prosecution. Supremacy is the quality or state of having more power, authority, or status than anyone else. Jurisprudence is the philosophy and theory of law. It is concerned primarily with what the law is and what it ought to be.

</details>

---

## 4. Security Operations

### Item 7 (of 90) — Wireless and Mobile Security — Managing Secure Mobile Devices

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.1. Given a scenario, apply common security techniques to computing resources.

Victor needs to choose a mobile device deployment option for his organization. He wants to allow users to use devices that his organization selects and purchases for their own use. Which mobile solution should he select?

- **A.** BOYD
- **B.** COPE
- **C.** CYOD
- **D.** VDI

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. COPE

**Explanation:** Answer B is correct. The corporate-owned, personally enabled (COPE) model allows end users to use their devices for personal as well as corporate use while providing corporate control and management of the mobile devices. BYOD is a bring-your-own-device model, which can create challenges when users manage and maintain their devices. CYOD, or choose your own device, allows users to select their own device. Virtual desktop infrastructure (VDI) runs applications on a remote system, allowing separation of data and systems while providing functionality to remote devices, but it is heavily bandwidth- and application-dependent.

</details>

### Item 8 (of 90) — Monitoring and Incident Response — Incident Response Data and Tools

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.9. Given a scenario, use data sources to support an investigation.

Trevor is investigating a security incident and would like to review raw network traffic that was sent between systems during the incident. What would be the best source of information for this work?

- **A.** IPS logs
- **B.** NetFlow records
- **C.** Vulnerability scans
- **D.** Packet capture

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Packet capture

**Explanation:** Answer D is correct. If packet captures are available, they would be the best source of information for Trevor, as they would contain the entire contents of the packets, including their payload. Vulnerability scans would not contain network traffic. NetFlow records only include header information and do not include payload data. IPS logs may contain limited packet data but only for packets that were flagged by the IPS for investigation.

</details>

### Item 12 (of 90) — Monitoring and Incident Response — Mitigation and Recovery

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.8. Explain appropriate incident response activities.

Denise wants to prevent her users from installing specific games on her organization’s computers. Which feature can she use to prevent known applications from being installed?

- **A.** HIPS
- **B.** Application allow list
- **C.** HIDS
- **D.** Application deny list

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Application deny list

**Explanation:** Answer D is correct. An application deny list feature blocks specific applications or files from being run or installed on a computer. An application allow list allows for the installation and running of the specified applications or files that are allowed. A host intrusion detection or prevention system (HIDS or HIPS) will not prevent application installation.

</details>

### Item 39 (of 90) — Identity and Access Management — Authentication Methods

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.6. Given a scenario, implement and maintain identity and access management.

The biometric authentication system that Monica has deployed has been allowing users to authenticate whose fingerprints do not match the users who they are authenticating as. What type of error is this called in biometric systems?

- **A.** CER
- **B.** False rejection
- **C.** False acceptance
- **D.** The efficacy rate

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. False acceptance

**Explanation:** Answer C is correct. This type of problem is an issue with false acceptance and can be a major issue for biometric systems. Monica needs to tune the system to reduce the false acceptance rates while minimizing false rejection rates. The crossover error rate (CER) is the point at which the false acceptance rate (FAR) and false rejection rate (FRR) cross over. Efficacy rate simply means how effective something is at performing its desired function.

</details>

### Item 40 (of 90) — Identity and Access Management — Authentication Methods

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.6. Given a scenario, implement and maintain identity and access management.

Devon is implementing multifactor authentication and wants to ensure that he is using different factors. The authentication system he is setting up requires a PIN and a biometric factor. What types of factors are these?

- **A.** They are both the same factor and cannot be used for multifactor authentication.
- **B.** Something you know and something you have
- **C.** Something you have and something you are
- **D.** Something you know and something you are

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Something you know and something you are

**Explanation:** Answer D is correct. A PIN is something you know, and a biometric factor is something you are. Devon is correctly using two different types of factors for his authentication scheme. If he was using a PIN and a password, he would be using two of the same type of factor, reducing the overall security of his environment.

</details>

### Item 41 (of 90) — Endpoint Security — Operating System Hardening

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.5. Given a scenario, modify enterprise capabilities to enhance security.

Riley is a system administrator tasked with enhancing the security of a small business network consisting of Windows systems. To accomplish this, Riley wants to enforce certain security measures, such as minimum password lengths and disabling the storage of passwords using reversible encryption. Which of the following approaches would best achieve Riley’s goal?

- **A.** Enforce these measures using antivirus software.
- **B.** Use SELinux to enforce these measures on all systems.
- **C.** Enforce these measures through firewalls and routers.
- **D.** Use GPOs to enforce these measures.

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Use GPOs to enforce these measures.

**Explanation:** Answer D is correct. Riley should use Group Policy Objects (GPOs) to enforce these measures. GPOs are an effective method for controlling settings on Windows systems, such as disabling guest accounts, setting minimum password lengths, and restricting software installations. This can be applied both locally or via Active Directory, facilitating the large-scale managed deployments of GPOs. While antivirus software, firewalls and routers, and SELinux can contribute to the security of the network, they don’t directly offer the ability to enforce the specific settings that Riley is interested in. Moreover, SELinux is a Linux-specific solution and would not apply to the Windows systems on this network. Therefore, using GPOs provides the most comprehensive and effective approach to achieving Riley’s goal.

</details>

### Item 50 (of 90) — Security Assessment and Testing — Penetration Testing

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.3. Explain various activities associated with vulnerability management.

Which one of the following reconnaissance techniques allows an attacker to gather information with the least likelihood of the target learning of the attack?

- **A.** OSINT
- **B.** Vulnerability scan
- **C.** SSH scan
- **D.** Ping sweep

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. OSINT

**Explanation:** Answer A is correct. Open source intelligence (OSINT) uses research techniques that mine publicly available information about the subject. OSINT would not trigger any alerts in the subject’s security systems. The other active reconnaissance techniques listed here all involve interactions with target systems that would leave log entries and other traces of the attacker’s actions.

</details>

### Item 51 (of 90) — Endpoint Security — Asset Management

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.2. Explain the security implications of proper hardware, software, and data asset management.

Malcolm needs to sanitize an SSD that uses full-disk encryption and that has been encrypted for its full-service life with the company he works for. What is the most effective means of making the data on the SSD no longer retrievable?

- **A.** Completely overwrite the drive with binary 0s.
- **B.** Destroy the encryption key for the drive and then use the SATA secure Erase command.
- **C.** Completely overwrite the drive with random patterns of binary 1s and 0s.
- **D.** Reformat the drive using a full format.

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Destroy the encryption key for the drive and then use the SATA secure Erase command.

**Explanation:** Answer B is correct. Malcolm can simply destroy all copies of the encryption key for the drive to make the data very difficult to access. Using the built-in secure Erase command will ensure that the data is no longer recoverable under any normal circumstances. Overwriting SSDs and other flash media that are overprovisioned with additional space for wear leveling purposes are likely to miss remnant data in spare or replaced space. Formatting a drive simply removes the file indices and does not remove the data.

</details>

### Item 53 (of 90) — Identity and Access Management — Authentication Methods

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.6. Given a scenario, implement and maintain identity and access management.

The authentication token that Naomi uses generates codes based on an algorithm that relies on the current time. What type of token does Naomi have?

- **A.** Time offset
- **B.** TOTP
- **C.** Timestamp
- **D.** HOTP

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. TOTP

**Explanation:** Answer B is correct. Naomi has a time-based OTP (TOTP) token. HMAC-based one-time password (HOTP) tokens use a mathematical function that increments based on an event, such as the click of a button. Timestamp and time offset are used for forensic and log analysis but are not types of tokens.

</details>

### Item 60 (of 90) — Security Assessment and Testing — Vulnerability Classification

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.3. Explain various activities associated with vulnerability management.

Damon discovered the vulnerability shown here when scanning a system on his network. What is the **best** action he can take to correct this vulnerability?

> **Figure A (Vulnerability Scan Details):**
> - **THREAT:** Users can access the FTP server with any random user name and password.
> - **IMPACT:** A remote user may exploit this vulnerability to obtain sensitive information.
> - **SOLUTION:** Restrict access to the FTP server by only granting authenticated users access.
> - **EXPLOITABILITY:** There is no exploitability information for this vulnerability.

- **A.** Add an intrusion prevention system.
- **B.** Require the use of strong passwords.
- **C.** Remove the FTP server.
- **D.** Add multifactor authentication to the FTP server.

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Remove the FTP server.

**Explanation:** Answer C is correct. The File Transfer Protocol (FTP) is an insecure protocol that should not be used today. Damon’s best course of action is to remove the FTP server and replace this insecure protocol with a secure alternative, such as FTPS.

</details>

### Item 61 (of 90) — Application Security — Application Security Controls

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.1. Given a scenario, apply common security techniques to computing resources.

Which one of the following approaches, when feasible, is the most effective way to defeat injection attacks?

- **A.** Input block lists
- **B.** Input allow lists
- **C.** Browser-based input validation
- **D.** Signature detection

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Input allow lists

**Explanation:** Answer B is correct. Input allow list approaches define the specific input type or range that users may provide. When developers can write clear business rules defining allowable user input, allow listing is definitely the most effective way to prevent injection attacks. Block lists achieve the same goal but attempt to block malicious content rather than allow approved content, so they are less effective. Browser-based input validation is not a good practice because an attacker can easily bypass that validation. Signature detection is generally not used for injection attacks but rather for antivirus software.

</details>

### Item 66 (of 90) — Digital Forensics — Conducting Digital Forensics

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.8. Explain appropriate incident response activities.

Carmen needs to make a forensic copy of a Linux system. What built-in Linux command-line tool can she use for that purpose?

- **A.** grep
- **B.** dd
- **C.** md5sum
- **D.** cat

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. dd

**Explanation:** Answer B is correct. The Linux dd command can be used to make a complete copy of a disk or volume. Since it is built into most Linux distributions, it is a handy way to make a copy. Once she is done, Carmen should use the shasum command to hash the copy and the original to validate her copying process. None of the other commands can be used to duplicate a disk.

</details>

### Item 69 (of 90) — Endpoint Security — Operating System Hardening

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.1. Given a scenario, apply common security techniques to computing resources.

Brent has documented the set of security settings and procedures used to configure systems before they are deployed in his organization. What industry term describes this sort of documentation?

- **A.** A config FAQ
- **B.** A secure baseline
- **C.** A nonrepudiation guide
- **D.** A lockdown guide

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. A secure baseline

**Explanation:** Answer B is correct. Secure baselines are used to document the settings and procedures used to configure systems or devices. The other answer choices are not common industry terms.

</details>

### Item 90 (of 90) — Digital Forensics — Conducting Digital Forensics

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 4. Security Operations — 4.8. Explain appropriate incident response activities.

What is the key difference between checksums and hashes?

- **A.** Hashes are reversible and can be used to generate the original file or data; checksums cannot be used to re-create the original file.
- **B.** Checksums are unique to every file; hashes are not.
- **C.** There is no difference—checksums and hashes are the same.
- **D.** Checksums are a small value used to detect errors, whereas hashes map to an arbitrarily sized output that is unique to each file hashed.

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Checksums are a small value used to detect errors, whereas hashes map to an arbitrarily sized output that is unique to each file hashed.

**Explanation:** Answer D is correct. A checksum is a computation that is used to determine whether a file or message has been changed, allowing error detection. A hash generates a unique value for a file and is a one-way function—it cannot be reversed to re-create the original file.

</details>

---

## 5. Security Program Management and Oversight

### Item 4 (of 90) — Security Governance and Compliance — Security Governance

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.1. Summarize elements of effective security governance.

Which type of governance model uses a bottom-up approach where individual business units are delegated the authority to achieve cybersecurity objectives?

- **A.** Compliance reporting
- **B.** Centralized
- **C.** Decentralized
- **D.** Anomalous

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Decentralized

**Explanation:** Answer C is correct. Decentralized governance models use a bottom-up approach, where individual business units are delegated the authority to achieve cybersecurity objectives and then may do so in the manner they see fit. A centralized governance model uses a top-down approach, where a central authority creates policies and standards that are then enforced throughout the organization. Anomalous has to do with anomalous behavior. Employees should be aware of such behavior, whether it be risky, unexpected, or unintentional. Organizations need to engage in both internal and external compliance reporting to ensure that they meet the regulatory requirements and maintain transparency within the organization and with external stakeholders.

</details>

### Item 13 (of 90) — Security Governance and Compliance — Third-Party Risk Management

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.3. Explain the processes associated with third-party risk assessment and management.

Nadia, a cybersecurity analyst at a medium-sized firm, is in the process of evaluating a new vendor that will handle sensitive data for her organization. What factors are most important for Nadia to consider during this vendor selection process?

- **A.** The vendor’s marketing strategy and brand recognition
- **B.** The vendor’s financial stability, reputation, product quality, and regulatory compliance
- **C.** The number of employees the vendor has and the location of the vendor’s headquarters
- **D.** The vendor’s total sales in the previous fiscal year and projected growth

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. The vendor’s financial stability, reputation, product quality, and regulatory compliance

**Explanation:** Answer B is correct. The vendor’s financial stability, reputation, product quality, and regulatory compliance are pertinent because these factors will help Nadia assess the reliability, credibility, and compliance of the vendor, particularly considering they will be handling sensitive data. Choosing based on the vendor’s marketing strategy and brand recognition can be misleading as these do not necessarily reflect the vendor’s security practices, regulatory compliance, or quality of service. The vendor’s number of employees and the location of the vendor’s headquarters are not directly indicative of their suitability to handle sensitive data or their compliance with relevant regulations. Similarly, the vendor’s total sales in the previous fiscal year and projected growth might provide an overview of their business performance but does not shed light on their security measures, compliance status, or how well they can protect sensitive data.

</details>

### Item 22 (of 90) — Security Assessment and Testing — Penetration Testing

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.5. Explain types and purposes of audits and assessments.

Clara, a security consultant, is hired by a company to conduct a penetration test. The company provides her with a high-level network diagram but no further details about the systems or configuration. What type of environment test is Clara likely to conduct?

- **A.** Fully known
- **B.** Known
- **C.** Unknown
- **D.** Partially known

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. Partially known

**Explanation:** Answer D is correct. In this scenario, Clara has been provided with some information about the environment—a high-level network diagram but not full details about the systems or configuration. This corresponds to a partially known environment test. Known environment tests provide the tester with full knowledge of the technology, configurations, and settings. Unknown environment tests provide no information about the environment, and the tester has to discover vulnerabilities as an attacker would. A fully known environment test is not a recognized classification in penetration testing; hence, it is not a valid choice.

</details>

### Item 25 (of 90) — Security Governance and Compliance — Understanding Policy Documents

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.1. Summarize elements of effective security governance.

Miles is drafting a document that provides a detailed step-by-step process that users may follow to connect to the VPN from remote locations. Alternatively, users may ask IT to help them configure the connection. What term best describes this document?

- **A.** Standard
- **B.** Guideline
- **C.** Procedure
- **D.** Policy

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Procedure

**Explanation:** Answer C is correct. A procedure offers a step-by-step process for completing a cybersecurity activity. The VPN instructions that Miles is creating are best described using this term. Policies are the overarching security objectives of an organization. Standards follow through on implementing security policies. And guidelines are recommended ways of carrying out a task.

</details>

### Item 29 (of 90) — Risk Management and Privacy — Managing Risk

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.2. Explain elements of the risk management process.

Keith recently conducted a comprehensive security review of his organization. He identified the 25 top risks to the organization and is pursuing different risk management strategies for each of these risks. In some cases, he is using multiple strategies to address a single risk. His goal is to reduce the overall level of risk so that it lies within his organization’s risk tolerance. Keith decides that the organization should integrate a threat intelligence feed with the firewall. What type of risk management strategy is this?

- **A.** Risk transference
- **B.** Risk acceptance
- **C.** Risk mitigation
- **D.** Risk avoidance

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** C. Risk mitigation

**Explanation:** Answer C is correct. The use of a threat intelligence feed to block connections at the firewall reduces the likelihood of a successful attack and is, therefore, a risk mitigation activity. Risk acceptance would be if Keith decides not to implement any measures against the risk. Risk avoidance would be if the organization ceased to conduct business. Risk transference would be if Keith purchased a cyber insurance policy against the risk.

</details>

### Item 33 (of 90) — Security Assessment and Testing — Penetration Testing

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.5. Explain types and purposes of audits and assessments.

Which one of the following tools is an exploitation framework commonly used by penetration testers?

- **A.** Metasploit
- **B.** Aircrack-ng
- **C.** Wireshark
- **D.** SET

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Metasploit

**Explanation:** Answer A is correct. Metasploit is the most popular exploitation framework used by penetration testers. Wireshark is a protocol analyzer. Aircrack-ng is a wireless network security testing tool. The Social Engineer’s Toolkit (SET) is a framework for conducting social engineering attacks.

</details>

### Item 42 (of 90) — Security Governance and Compliance — Complying with Laws and Regulations

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.4. Summarize elements of effective security compliance.

Carlos is the Chief Information Security Officer (CISO) at a major online retail platform operating in the United States. The platform processes a significant amount of credit card transactions daily. Carlos is aware of the company’s obligation to meet certain regulatory standards and also the severe consequences of noncompliance. He seeks to ensure that the company’s practices for storing, processing, and transmitting credit card information adhere to a particular standard. Which of the following regulations is Carlos most concerned about?

- **A.** PCI DSS
- **B.** GDPR
- **C.** HIPAA
- **D.** SOX

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. PCI DSS

**Explanation:** Answer A is correct. Carlos should primarily focus on the Payment Card Industry Data Security Standard (PCI DSS), which provides detailed rules about the storage, processing, and transmission of credit card information. In contrast, HIPAA applies to health-care providers, insurers, and information clearinghouses, not retail platforms. The Sarbanes–Oxley (SOX) Act focuses on the financial records of publicly traded companies. While the General Data Protection Regulation (GDPR) is essential for any organization processing the data of European Union (EU) residents, it is not specific to credit card data. Hence, while Carlos should be aware of all relevant regulations, PCI DSS is the most directly applicable to the company’s credit card transactions.

</details>

### Item 44 (of 90) — Security Assessment and Testing — Penetration Testing

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.3. Explain the processes associated with third-party risk assessment and management.

Maya is conducting a penetration test and is considering attacking systems belonging to a subsidiary of the target organization in an attempt to gain access. She is unsure whether this is permitted. What document should she consult to determine if this is acceptable activity?

- **A.** Lessons learned report
- **B.** Rules of engagement
- **C.** Contract
- **D.** Statement of work

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Rules of engagement

**Explanation:** Answer B is correct. The rules of engagement provide technical details about the parameters of the test. This level of detail would not normally be found in a contract or statement of work. The lessons learned report is not produced until after the test.

</details>

### Item 49 (of 90) — Risk Management and Privacy — Risk Tracking

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.2. Explain elements of the risk management process.

What of the following would best allow you to quickly summarize key risk indicators in real time for management using graphs and charts?

- **A.** Risk trend analysis
- **B.** Dashboard reporting
- **C.** Regular updates
- **D.** Risk event reports

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. Dashboard reporting

**Explanation:** Answer B is correct. Dashboard reporting utilizes visual aids like graphs and charts to summarize risk data, usually in real time. This allows for a quick understanding and monitoring of key risk indicators. Regular updates are routine reports that provide stakeholders with the status of risks, the effectiveness of controls, and any recent changes or developments. Risk trend analysis reporting involves analyzing historical data to identify patterns or trends in the risks faced by the organization. Risk event reports focus on documenting specific risk events, such as security breaches or incidents, their impacts, and the responses taken.

</details>

### Item 59 (of 90) — Security Governance and Compliance — Security Awareness and Training

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.6. Given a scenario, implement security awareness practices.

Andre, a customer service representative at an online retail company, is undergoing a security training program. As part of his role, he frequently communicates with customers, handling their queries and complaints. Which type of training would best equip Andre to handle social engineering and pretexting attacks that he may encounter in his work?

- **A.** Role-based training
- **B.** Anomalous behavior recognition
- **C.** Hybrid/remote work environment training
- **D.** Security policy training

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** A. Role-based training

**Explanation:** Answer A is correct. The correct answer is role-based training. This approach tailors the training content to the specific job responsibilities of an individual. For a customer service representative like Andre, the focus would be on nontechnical aspects, particularly on dealing with social engineering and pretexting attacks. Anomalous behavior recognition, while important, is more focused on recognizing unexpected or risky behavior internally and is not specifically tailored to his role. Hybrid/remote work environment training and security policy training, although crucial, deal with best practices for remote work security and organizational security policies, respectively, and are not directly related to handling social engineering and pretexting attacks, which are a significant part of Andre’s job responsibilities.

</details>

### Item 65 (of 90) — Security Assessment and Testing — Audits and Assessments

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.5. Explain types and purposes of audits and assessments.

Miriam is a cybersecurity manager at a major financial institution. As part of her duties, she has been tasked to plan the institution’s information security program, which includes security testing, assessments, and audits. Her team is especially concerned about the security of their newly implemented online banking system. Given that Miriam’s team has limited resources, she needs to prioritize which parts of the system to test first. Which of the following factors is **most** important for her to consider when scheduling security controls for review?

- **A.** The average age and background of the system’s users
- **B.** The availability of advanced testing tools in the market
- **C.** The number of transactions that pass through the system daily
- **D.** The personal information stored within the system and its likelihood to come under attack

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** D. The personal information stored within the system and its likelihood to come under attack

**Explanation:** Answer D is correct. The personal information stored within the system and its likelihood to come under attack aligns with the factors that Miriam should consider when scheduling security controls for review. This includes the sensitivity of the information contained in the tested systems and applications and the risk that the system will come under attack. The availability of tools is not a deciding factor. Instead, Miriam should focus on the effectiveness of her current tools and how they fit into her testing strategy. The number of transactions that pass through the system daily is not necessarily a direct factor for scheduling security controls for review. While high-traffic systems may be more appealing targets for attackers, it’s the system’s overall criticality, sensitivity of data, and risk of attack that should guide decision-making. The average age and background of the system’s users are not relevant to scheduling security controls for review. The demographics of users do not directly affect the vulnerability or the criticality of the system. Instead, system testing should focus on inherent system risks and vulnerabilities.

</details>

### Item 71 (of 90) — Security Governance and Compliance — Third-Party Risk Management

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.3. Explain the processes associated with third-party risk assessment and management.

Grant would like to create an agreement with a SaaS provider that specifies the amount of downtime that is acceptable. What document would typically contain this type of requirement?

- **A.** MSA
- **B.** SLA
- **C.** MOU
- **D.** BPA

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. SLA

**Explanation:** Answer B is correct. Service level agreements (SLAs) are written contracts that specify the conditions of service that will be provided by the vendor and the remedies available to the customer if the vendor fails to meet the SLA. SLAs commonly cover issues such as system availability, data durability, and response time.

</details>

### Item 77 (of 90) — Security Governance and Compliance — Complying with Laws and Regulations

- [ ] Flag for study (`missed-questions.md`)
- **Exam Objective:** 5. Security Program Management and Oversight — 5.4. Summarize elements of effective security compliance.

Fiona is an IT compliance officer at a large U.S. publicly traded tech company. Her role involves ensuring that the financial records of the company are secured with a high degree of assurance. She understands that there is a particular act that mandates such assurance for the IT systems storing and processing these records. Which of the following acts is Fiona most focused on ensuring her company complies with?

- **A.** GLBA
- **B.** SOX
- **C.** HIPAA
- **D.** FERPA

<details>
<summary>Show Correct Answer & Explanation</summary>

**Correct Answer:** B. SOX

**Explanation:** Answer B is correct. Fiona’s main focus in this situation is the Sarbanes–Oxley Act (SOX Act), as it is specifically designed for U.S. publicly traded companies. It insists on a high level of confidence in the IT systems that manage these companies’ financial records. The Family Educational Rights and Privacy Act (FERPA) applies to educational institutions in the U.S., mandating the secure handling of student records. The Gramm–Leach–Bliley Act (GLBA) is aimed at U.S. financial institutions, necessitating them to establish a formal security program. The Health Insurance Portability and Accountability Act (HIPAA) sets the rules for healthcare providers, insurance firms, and health information clearinghouses in the U.S., calling for adherence to security and privacy standards related to health information. While each of these regulations plays a crucial role within their specific sectors, in Fiona’s role at a publicly traded tech firm, it’s the SOX Act that is most pertinent.

</details>
