

**Cloud Storage Management System** 



About the Project

The Cloud Storage Management System is a full-stack web application designed to replicate the core functionalities of popular cloud storage platforms such as Google Drive.

It provides users with a secure and efficient way to store, organize, access, and share files online through a web-based interface.

The application enables users to upload files to cloud storage, organize them using folders and subfolders, and perform essential file operations such as rename, move, download, preview, delete, and restore. A dedicated Trash system ensures that deleted files are soft-deleted and can be recovered when needed, improving data safety and usability.

Security is a key focus of this project. The system uses JWT-based authentication and encrypted passwords to ensure that only authorized users can access their data. All sensitive operations are protected through role-based access control and permission checks, preventing unauthorized file access or sharing.

The backend is built using Spring Boot, which exposes RESTful APIs to handle authentication, file management, folder hierarchy, sharing logic, and search operations. Files are stored in cloud storage services (AWS S3 / Supabase) using secure signed URLs, ensuring scalability and efficient file handling. File metadata such as name, size, type, ownership, and permissions are stored in a relational database for fast retrieval and search optimization.

The frontend is developed using React, providing a responsive and intuitive user interface similar to a modern file explorer. Features such as breadcrumbs, pagination, drag-and-drop uploads, modals for sharing and moving files, and real-time UI updates enhance the overall user experience.

Overall, this project demonstrates a real-world cloud storage architecture, showcasing best practices in full-stack development, security, scalability, and user experience design. It serves as a strong portfolio project and a practical example of building enterprise-level applications.







🎯 Aim of the Project

The primary aim of this project is to design and develop a secure, scalable, and user-friendly cloud storage platform that closely resembles real-world applications like Google Drive. The project focuses on implementing both backend and frontend functionalities that are commonly used in enterprise-level systems.

One of the key objectives is to build a robust backend using Spring Boot, capable of handling authentication, authorization, file operations, folder hierarchy management, and sharing mechanisms through well-structured REST APIs. Emphasis is placed on writing clean, maintainable, and secure code that follows industry best practices.

Another important goal is to ensure data security and access control. This includes implementing JWT-based authentication, encrypted password storage, and permission checks to make sure users can access only their own files or files explicitly shared with them.

The project also aims to provide a modern and intuitive file explorer user interface using React. The UI is designed to be easy to use, responsive, and similar to widely used cloud storage platforms, enabling users to manage files and folders efficiently without complexity.

A significant objective is to understand and implement core file management concepts, such as uploading, downloading, renaming, moving, deleting, restoring, and sharing files. The project also explores how file permissions and sharing links with expiry work in real-world systems.

Finally, this project aims to give hands-on experience with cloud storage services such as AWS S3 or Supabase. By integrating external storage with backend APIs, the project demonstrates how modern applications handle large files, ensure scalability, and separate file storage from application logic.



\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📝 Project Summary

This Cloud Storage Management System is a full-stack web application that provides users with a secure and efficient platform to store and manage their digital files online. The system is designed to handle everyday file operations while maintaining high standards of security, performance, and usability.

Users can register and authenticate securely using JWT-based authentication, ensuring that only authorized users can access the application. Passwords are encrypted using BCrypt, protecting sensitive user credentials and preventing unauthorized access.

Once authenticated, users can upload files to cloud storage services such as AWS S3 or Supabase. The application stores file metadata—including file name, size, type, owner, and permissions—in a relational database, while the actual file content is securely stored in cloud storage. This separation improves scalability and performance.

The system allows users to organize files using folders and subfolders, creating a hierarchical structure similar to a traditional file system. Users can easily rename, move, delete, and restore files, providing flexibility in managing large numbers of files. Deleted files are not removed immediately; instead, they are moved to a Trash system, allowing recovery and preventing accidental data loss.

To support collaboration, the application provides a secure file sharing mechanism. Users can generate shareable links with controlled permissions and expiry times, ensuring safe and temporary access to files. Permission checks are enforced at the backend to prevent unauthorized actions.

For improved usability and performance, the system includes search and pagination features, allowing users to quickly locate files even when managing large datasets. Database indexing and optimized APIs ensure fast response times.

Overall, this project demonstrates a real-world cloud storage solution, combining secure backend APIs with an intuitive frontend interface. It showcases practical knowledge of full-stack development, cloud integration, and system design best practices.



Introduction

Efficient file management has become a fundamental requirement in modern web applications, especially with the increasing reliance on cloud-based solutions. Users expect the ability to store, access, and manage their files securely from anywhere, at any time, without worrying about data loss or unauthorized access.

This project simulates a real-world cloud drive system, similar to popular platforms like Google Drive, where users can upload files to the cloud, organize them using folders, and perform various file operations through a web interface. The application is designed to handle common challenges associated with cloud storage, such as security, scalability, and performance.

The backend of the application is developed using Spring Boot, which provides a robust framework for building secure and scalable RESTful APIs. These APIs manage authentication, file and folder operations, sharing logic, search functionality, and permission checks. Security is enforced using JWT-based authentication and role-based access control to protect user data.

The frontend is built using React, delivering a smooth, responsive, and interactive user experience. Features such as a file explorer layout, breadcrumbs for navigation, drag-and-drop uploads, modals for sharing and moving files, and real-time UI updates help create a modern and intuitive interface.

Overall, this project effectively demonstrates full-stack development skills, including backend API design, frontend integration, cloud storage handling, and application security. It reflects enterprise-level application design principles and serves as a strong portfolio project for real-world software development scenarios.



🛠 Tech Stack

🔹 Backend

•	Java

•	Spring Boot

•	Spring Security

•	JWT Authentication

•	PostgreSQL

•	Hibernate / JPA

🔹 Frontend

•	React.js

•	Tailwind CSS

•	Axios

•	React Router

🔹 Tools \& Others

•	Postman (API testing)

•	Git \& GitHub

•	VS Code / IntelliJ IDEA

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🏗 Project Architecture

The Cloud Storage Management System follows a layered, client–server architecture that cleanly separates responsibilities between the frontend, backend, database, and cloud storage. This design ensures scalability, security, and maintainability, similar to enterprise-level applications.

Architecture Overview



User (Browser)

&nbsp;    ↓

Frontend (React)

&nbsp;    ↓  REST APIs (JWT secured)

Backend (Spring Boot)

&nbsp;    ↓

Database (PostgreSQL)   





🎨 Frontend Layer (Client)

•	Built using React

•	Runs in the user’s browser

•	Responsible for:

o	Rendering UI (Dashboard, File Explorer, Modals)

o	Handling user interactions (upload, move, share, delete)

o	Sending API requests to the backend

•	Uses JWT tokens to access secured APIs

•	Communicates with backend via REST APIs (Axios)

Focus: User experience and interaction

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

⚙ Backend Layer (Application Server)

•	Built using Spring Boot

•	Acts as the core of the system

•	Responsible for:

o	Authentication \& authorization (JWT, Spring Security)

o	Business logic for files, folders, sharing, and permissions

o	Validating user access and ownership

o	Generating signed URLs for upload/download

o	Managing Trash, Starred, Search, and Storage usage

&nbsp;Focus: Security, business rules, and data processing

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🗄 Database Layer (PostgreSQL)

•	Stores application data, not file contents

•	Contains:

o	Users

o	Files metadata

o	Folder hierarchy

o	Share permissions

o	Starred and Trash status

•	Uses indexes for fast search and pagination

&nbsp;Focus: Structured data \& relationships

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_



👤 Use Cases

The Cloud Storage Management System supports multiple real-world use cases that cover everyday file handling and collaboration scenarios. Each use case is designed with a strong focus on security, usability, and performance.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔐 User Authentication

Users can securely access the application through a robust authentication mechanism.

•	Users can sign up and log in using their credentials.

•	Passwords are encrypted using BCrypt, ensuring that sensitive information is never stored in plain text.

•	JWT-based authentication is used to manage user sessions and secure API endpoints.

•	Unauthorized users are prevented from accessing protected resources.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📁 File Management

The system allows users to manage their files efficiently throughout their lifecycle.

•	Users can upload files to cloud storage services such as AWS S3 or Supabase.

•	Files can be downloaded securely at any time.

•	Supported file types (images, PDFs, etc.) can be previewed directly in the browser.

•	Users can rename files to maintain clarity and organization.

•	Files can be moved between folders, enabling flexible file organization.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📂 Folder Management

Folders help users organize files in a structured and hierarchical manner.

•	Users can create nested folders and subfolders to group related files.

•	The system maintains a folder hierarchy similar to a traditional file system.

•	Breadcrumb navigation allows users to easily track their current location and move between parent folders quickly.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔍 Search \& Optimization

Efficient file retrieval is supported even for large datasets.

•	Users can search files by name to quickly locate required files.

•	Database indexing improves search performance.

•	Pagination is implemented to efficiently load and display large file lists without affecting application performance.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔗 Sharing \& Permissions

The application supports controlled file sharing and collaboration.

•	Users can share files using secure shareable links.

•	Permissions can be configured to control access (view or download).

•	Share links can be set with an expiry time, ensuring temporary and secure access.

•	Backend permission checks ensure that only authorized users can access shared resources.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🗑 Trash Management

The Trash system prevents accidental data loss and improves file recovery.

•	Deleted files are soft deleted and moved to the Trash instead of being removed permanently.

•	Users can restore files from the Trash to their original location.

•	Files can also be permanently deleted if no longer needed.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

These use cases together demonstrate a complete cloud storage workflow, covering authentication, file handling, collaboration, and data safety. The system closely follows real-world cloud storage application behavior.

.

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🖼 Screenshots \& Functionality Explanation

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔐 Login \& Signup

The Login \& Signup feature provides a secure authentication system that allows users to create accounts and access the application safely.

•	New users can register using the Signup page.

•	Existing users can log in using valid credentials.

•	Authentication is handled using JWT tokens.

•	Passwords are encrypted using BCrypt.

•	Unauthorized users are blocked from accessing protected routes.

📸 Screenshots: Login \& Signup UI

<img src="./screenshots/auth/LoginPage.png" width="800"/>

<img src="./screenshots/auth/SignupPage.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📂 Dashboard \& File Explorer

The Dashboard serves as the central workspace for users.

•	Displays files and folders in a structured file explorer.

•	Supports hierarchical folder structure.

•	Breadcrumb navigation enables easy folder traversal.

•	Action buttons allow rename, move, share, and delete operations.

📸 Screenshot: Dashboard with file explorer

<img src="./screenshots/dashboard/Dashboard.png" width="800"/>

<img src="./screenshots/dashboard/BreadcrumbNavigation.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

⬆ File Upload

The File Upload feature allows users to upload files securely to cloud storage.

•	Upload files to My Drive or selected folders.

•	Supports documents, images, and PDFs.

•	Displays real-time upload progress.

📸 Screenshots: File upload flow

<img src="./screenshots/file-actions/uploadoption.png" width="800"/>

<img src="./screenshots/file-actions/uploadingfile.png" width="800"/>

<img src="./screenshots/file-actions/uploadedfile.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔍 Search \& Pagination

The Search \& Pagination feature improves usability and performance.

•	Search files by name instantly.

•	Dynamic result updates.

•	Pagination ensures efficient loading for large datasets.

📸 Screenshot: Search with pagination

<img src="./screenshots/search-starred/MyDriveSearch.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🔗 File Sharing / Shared with Me

This feature enables secure file sharing and collaboration.

•	Generate shareable links.

•	Configure view/download permissions.

•	Access files shared by other users.

•	Shared files appear under Shared with Me.

•	File ownership remains with the original owner.

📸 Screenshots: File sharing \& Shared with Me

<img src="./screenshots/sharing/ShareFileOption.png" width="800"/>

<img src="./screenshots/sharing/ShareWithMe.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🗑 Trash

The Trash feature safely manages deleted files.

•	Files are soft-deleted and moved to Trash.

•	Restore files to original location.

•	Permanently delete files when required.

📸 Screenshot: Trash view

<img src="./screenshots/storage-trash/RestoreAndPermanentDeleteFolder.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

💾 Storage Usage View

The Storage Usage View shows storage consumption details.

•	Displays total allocated storage.

•	Shows used and remaining space.

•	Visual progress bar representation.

•	Data fetched securely from backend APIs.

📸 Screenshot: Storage usage

<img src="./screenshots/storage-trash/StorageUsageView.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

⭐ Starred Files

The Starred Files feature helps users quickly access important files.

•	Star or unstar files using a star icon.

•	Starred files are highlighted.

•	Prioritized display for quick access.

📸 Screenshot: Starred files

<img src="./screenshots/search-starred/Starred.png" width="800"/>

<img src="./screenshots/search-starred/StarAndUnstarOption.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📁 My Drive

My Drive is the primary personal storage space for users.

•	Default landing page after login.

•	Displays user-owned files and folders.

•	Root folder for entire hierarchy.

📸 Screenshot: My Drive view

<img src="./screenshots/dashboard/MyDrive.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

👁 File Preview

File Preview allows viewing files without downloading.

•	Preview images and PDFs in browser.

•	Quick access to file content.

•	Permission-controlled preview access.

📸 Screenshots: File preview

<img src="./screenshots/file-actions/PreviewOption.png" width="800"/>

<img src="./screenshots/file-actions/PreviewOpenInBrowser.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📂 Move File

Move File allows reorganization of files.

•	Move files between folders.

•	Maintains file metadata.

•	Helps keep storage structured.

📸 Screenshot: Move file

<img src="./screenshots/file-actions/FileMoveOption.png" width="800"/>

<img src="./screenshots/file-actions/MoveFile.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

✏ Rename File

Rename File updates file names without affecting content.

•	Change file names easily.

•	Metadata and content remain unchanged.

📸 Screenshot: Rename file

<img src="./screenshots/file-actions/FileRenameOption.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📁 Rename Folder

Rename Folder updates folder names safely.

•	Folder structure remains intact.

•	Improves folder organization.

📸 Screenshot: Rename folder

<img src="./screenshots/folder-actions/RenameFolder.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

📁 Create New Folder

Create New Folder enables structured organization.

•	Create folders in My Drive or subfolders.

•	Supports nested hierarchy.

📸 Screenshot: New folder creation

<img src="./screenshots/folder-actions/FolderCreation.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🗑 Delete File

Delete File uses soft-delete mechanism.

•	Files moved to Trash first.

•	Restore or permanently delete later.

📸 Screenshot: File delete \& Trash

<img src="./screenshots/file-actions/FileSoftDelete.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🖱 Drag and Drop Folder

Drag and Drop Folder improves folder management.

•	Drag folders into other folders.

•	Updates hierarchy automatically.

•	Preserves subfolders and files.

📸 Screenshot: Drag \& Drop folder

<img src="./screenshots/folder-actions/FolderDragandDrop.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

⬇ File Download

File Download enables secure file retrieval.

•	Download files from My Drive.

•	Preserves original file name and format.

📸 Screenshot: File download

<img src="./screenshots/file-actions/FileDownloadoption.png" width="800"/>

\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

🚪 Logout

Logout securely ends user sessions.

•	Clears authentication data.

•	Redirects to login page.

•	Prevents unauthorized access.

📸 Screenshot: Logout option

<img src="./screenshots/auth/Logout.png" width="800"/>







🔮 Future Enhancements

The Cloud Storage Management System is designed with scalability and extensibility in mind. The following enhancements can be implemented in future iterations to further improve functionality, performance, and user experience.

•	File versioning to track changes and restore previous versions

•	Bulk operations (upload, move, delete, rename)

•	Real-time collaboration on shared files

•	Comments and annotations on files

•	Advanced search filters (file type, size, date)

•	Full-text search inside documents



Conclusion

The Cloud Storage Management System successfully demonstrates the design and implementation of a complete, real-world full-stack application. By combining a secure backend with an interactive frontend and cloud storage integration, the project closely replicates the functionality of modern cloud drive platforms.

Throughout the development process, this project provided in-depth understanding of secure REST API development, including authentication, authorization, and role-based access control using industry-standard practices. Integrating cloud storage services such as AWS S3 or Supabase offered practical exposure to handling large files, generating signed URLs, and managing file metadata efficiently.

The project also strengthened knowledge of frontend–backend integration, where React-based UI components interact seamlessly with Spring Boot APIs to deliver a responsive and user-friendly experience. Features like drag-and-drop uploads, breadcrumbs, search, pagination, sharing, and trash management reflect real-world application workflows.

From an architectural perspective, the system follows scalable and maintainable design principles, separating concerns between authentication, file management, storage, and UI layers. This makes the application easier to extend, maintain, and deploy in production environments.

Overall, this project serves as a production-ready foundation that can be further enhanced with advanced features such as:

•	Real-time collaboration

•	File version control

•	Activity logs and audit trails

•	Mobile and tablet support

•	Role-based dashboards and analytics

The Cloud Storage Management System stands as a strong portfolio project, showcasing practical skills in full-stack development, cloud integration, security, and enterprise-level application design.











