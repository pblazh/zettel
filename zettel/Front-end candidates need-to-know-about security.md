---
created: 2023.11.11_10:44:40
updated: 2023.11.11_10:44:40
---
#note #security #programming

# Front-end candidates need-to-know-about security

## Need-to-know list to test candidates on the frontend-dev positions

### How HTTP[fn:1] protocol works

#### The basic of a client server architecture in HTTP[fn:1],

  What is request/responce.

#### *HTTP[fn:1] headers. What is an HTTP[fn:1] header. The list of the most used ones.*

  Allow the client and the server pass an additinall information with the
  request or the responce. For example to autentificate WWW-Authenticate,
  to provide the type or length of a content with Content-Type and
  Content-Length to adjust caching with Pragma, Expires, Etag.

#### *HTTP responce status codes. Devision status codes on groups.*

  Status codes are issued by a server in response to a client's request made to the server.
  1XX - informational, 2XX - success, 3XX - redirection, 4XX - client
  errors, 5XX - server errors

#### *HTTP[fn:1] methods*

  By sending a method client indicate the desired action to be performed
  for a given resource.
  (GET, POST, PUT, DELETE, HEAD, TRACE, OPTIONS, CONNECT)

#### *WWW-Authenticate*

  Server sends a header:
  WWW-Authenticate: Basic realm="realm"
  Client responce with a header
  Authorization: Basic {base64(username:password)}

### Security flaws

#### *Cookies, how cookies are different from LocalStorage*

  The main difference related to security cookies are send to the server
  with every request unintentionally. They have also size limit of 4kb.

#### *eval*

  It is a possible vector for cross-site scripting since allow to evalute a
  user provided input
  Using eval code could be obfuscated to trick filters

#### *What are alternatives to eval*

  setTimeout(string, 0)
  new Function(string)
  document.write(...)

### Security enhancements

#### *Same Origin Policy*

  The same-origin policy restricts how a document or script loaded from
  one origin can interact with a resource from another origin. Usually
  origing is domain + port.

#### *Headers*

  *X-Frame-Options* indicates whether or not a browser should be allowed to
  render a page in a <frame>, `<iframe>` to avoid clickjacking
  *Public-Key-Pins* associates a specific cryptographic public key with a
  certain web server to decrease the risk of MITM attacks.
  *Strict-Transport-Security* informs browsers that site should only be accessed using HTTPS
  *Referrer-Policy* governs which referrer information should be included in
  the request.

#### *CORS*,

   is a mechanism that uses additional HTTP headers to let a user agent gain
   permission to access selected resources from a server on a different
   origin.

#### *CSP (Content-Security-Policy)*

  The HTTP Content-Security-Policy response header allows web site
  administrators to control resources the user agent is allowed to load
  for a given page and prevent from embeding inline scripts.
  This helps guard against cross-site scripting attacks (XSS).

### Vulnerability types

#### *Verb tampering*

  Using one HTTP method instead of another. For example accees is
  forbiden but one method with one method but open with another.

#### *XSS*[fn:5]

  possibility to in execute a foreign script on the attacked page by
  posting a comment with JavaScript tag inside.

#### *CSRF*[fn:6]

  Is an attack that forces an end user to execute unwanted actions on a
  web application in which they're currently authenticated. For example
  to insert on page <img src="http://secret.com?dele=1"> and ask
  administartor of a secret.com to visit it.

#### *Clickjacking*

  is when an attacker uses transparent layers to trick a
  user into clicking on a button or link on another page when they were
  intending to click on the the top level page.

#### *injections* (Code, SQL, Command)

  Is an attack which consists of injection of a SQL query, shell command
  etc via the input data from the client to the application.

[fn:1] Hyper Text Transferf Protocl
[fn:2] Representational State Transfer
[fn:3] Cross-Origin Resource Sharing
[fn:4] Content Security Policy
[fn:5] Cross Site Scripting
[fn:6] Cross-Site Request Forgery


> [!INFO] See
> [[Web security topics]]
