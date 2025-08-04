# Part 1-Patient Management Dashboard Prototype

Currently using `https://graphqlzero.almansi.me/api` as a mock GraphQL API for the patient management dashboard prototype.
Creating and Updating of patient is not reflected on the mock API, but actual front-end functionality is implemented.

* Install dependencies:

```bash
npm install
```

* Generates GraphQL schema, hooks and types:
```bash
npm run codegen
```

* Start the development server:

```bash
npm run dev  
```

# Part 2-System Design 

## Architecture Diagram and Key Technologies

![Architecture Diagram](./exam/architectural-diagram.png)

### CloudFlare 
- serves as an initial entry point for the application, providing DDoS protection and other basic security features.
### Vercel 
- hosts the frontend application, ensuring fast delivery and scalability, also offers vercel functions for microservices and easy deployment and rollback of features
### NextJS
- React framework used for building the frontend application, providing server-side rendering and server side APIs. Works well with Vercel.
### NextAuth 
- authentication library for Next.js, used to handle user authentication and session management, supports various providers.
### MongoDB Atlas
- it provides HIPAA compliance and field-level encryption for sensitive data.

MongoDB Atlas
https://www.mongodb.com/products/platform/trust/hipaa
https://www.mongodb.com/resources/products/capabilities/field-level-encryption

## Scalability and Security Considerations

- Use of Vercel for hosting ensures automatic scaling based on traffic, allowing the application to handle varying loads efficiently.
- Vercel's serverless functions can be used for backend operations, allowing for easy scaling and management of microservices. This can be implemented for heavy operations like processing notification related to scheduling appointments.
- MongoDB Atlas provides a managed database solution with built-in scalability and security features, including encryption
- NextAuth handles user authentication securely, supporting multiple providers and easy session management.
- CloudFlare creates an additional layer of security with DDoS protection and other security features.
- Requiring OTP and 2FA for medical staff enhances security, ensuring that only authorized personnel can access sensitive data.
- Using third-party services for Video Conferencing ensures that the application can scale without managing these services in-house, while also providing reliable and secure communication channels.

## Microservices Approach

- Different functionalities are separated into distinct services. This allows for better scalability and maintainability.
- For example, the appointment scheduling service can be separated from the patient management service, allowing each to scale independently based on demand.

# Part 3-Technical Leadership Question

Describe a challenging technical decision you've made that balanced:
• Technical complexity
• Team capabilities
• Business requirements
• Long-term maintainability

In a previous project, we had to decide if we are to build a custom authentication system or use an existing solution like Auth0. 
 
After evaluating the options, we decided to use Auth0 for the following reasons:
 
- Building a custom authentication system would have required significant time and resources
- Our team had limited experience with authentication systems, and using a third-party solution would allow us to leverage their expertise and best practices.
- The project had tight deadlines, and using Auth0 would allow us to meet the requirements without delaying the project.
- Auth0 provided a scalable and secure solution that would allow us to focus on building the core features of the application rather than managing authentication.
- This decision allowed us to deliver the project on time while ensuring that we had a secure and maintain
 