---
created: 2023.11.11_10:48:09
updated: 2023.11.11_10:48:09
---
#note #programming #security

# Front-end security memo

## Crucial security related things to remember when developing a frontend

### The goal

The goal of this document is to give developers the short overview of security related issues they need to remember during developing the frontend of an application or when testing an application on security threats. Mostly the server side code is much more vulnerable since it has access to sensitive data but some vulnerabilities could be prevented on the client size by following good practices and avoiding some unsecure constructions. Sometimes client code is also responsible for revealing sensitive information which could facilitate attacks.
If consider the to 10 attacks listed by OWASP[fn:1] most of them could be caused by frontend flaws as well.

- [X] Injection
- [ ] Broken Authentication
- [X] Sensitive data exposure
- [ ] XML Entities
- [ ] Broken Access control
- [X] Security misconfiguration
- [X] Cross Site Scripting
- [X] Insecure deserialisation
- [X] Using components with known vulnerabilities
- [X] Insufficient logging and monitoring

### The main principles

- There is no silver bullet so the that article give you only the direction in which you should think but not the complete list of rules.
- Thin strategically. Do not ignore threats just because you code is not affected, think about future modification and usage of your components by other developers.
- Understand the reason the rules to be created and not apply them blindly. And remember that devil is in the details.
- Use automatic tools as well as manual testing.

### The differences of frontend

Security issues in frontend world is quite different from backend mostly due to the fact that the most critical resources are guarded by backend access control configuration. But frontend on the other hand is dealing with human beings who are the most vulnerable component of a system. Another serious issues what frontend is responsible to is exposure of sensitive information which is third of most common vulnerabilities.

To prevent security issues could be used different techniques but the best result you can acquire by combining all of them.

### Techniques

- *Source Code review.*
  That is most tedious and expensive part of a security audit but
  simultaneously the most reliable one.
- *Static code analysis*
  That is automatic and accordingly cheaper version of a manual testing what
  is main advantage of it. The main disadvantage is a really small outcome
  especially in frontend world where due to dynamic nature of a javascript
  you could only prohibit some most dangerous constructions.
- *Unit testing.*
  The main goal of testing is not security per se but it could helps a lot by
  testing of undesirable side effects an data consistency.
- *Penetration testing.*
  The only test which could prove existing vulnerability but alas couldn't
  prove the security. Penetrations testing is the most expensive one due to qualification
  requirements and its manual and creative nature.
- *Runtime application testing*
  Automatic analog of the penetration testing. Usually uses a gremling
  approach. A running application is flooded with all possible combination of
  input in a hope to break the breach.
- *Logging*
  The absolutely necessary technique since without information of existing
  attempts of breaching security is totally not possible to prove the defence
  worked well.

### The security audit planing

To successfully withstand the danger of an outer world the absolute necessity is a well established protocol. If we look on the securest aria of modern technology aviation we see the next points to follow in the face of danger.

##### No hurry.

  If you application is already vulnerable much better to spend some time
  analyses than make it even more insequre in a rush.

##### All critical works are made in a pair.

  Never relay on your own knowledge. In critical situation everything should
  be double checked but another person.

##### Use a checklist.

  It prevent you from forgetting in a panic simple cases and give you time to
  think about more complicated ones.

##### Exmaple checklist

  - Infrastructure
    - All third party libraries are up to date. (You could use some tools to regularly check if project dependencies are up to date.
    - Own and third party code is locally stored checked and signed. That is absolutely unacceptable to have in project 3d party code from non reliable sources.
  - Prevent leakage of information
    - Do not leave comments in the production code
    - Do not leave console logs in the production code
    - Do not let out the information about framework, libraries or theirs versions.
    - Do not forget system or hidden files ie .DS_Store, *.swp, *.bak etc.
    - Do not store any sensitive and important data on userside ( cookies, localStorage, hidden form fields) possible
    - Do not use cookies if not necessary. Make them expire as soon as possible
  - Content-Security-Policy[fn:2] is applied
    - Scripts and styles should be allowed only from own sources.
    - Usage of online scripts should be prohibited unless it is the absolute necessity in this case all inline scripts should be signed.
    - Eval should be prohibited.
    - Reporting should be enabled
  - Security headers are sent by server
    - Content-Security-Policy
    - X-XSS-Protection
    - X-Frame-Options
    - Public-Key-Pins
    - Strict-Transport-Security
  * Zones of high risk
    - Sensitive information stored in application state
      - check if information is deleted on user logged out, pressed back etc.
      - sensitive information shouldn't be stored in localStorage and sessionStorage
    - Authentication
    - Forms
      - check if CSRF protection techniques are used
      - for password used <input type=password />
      - autocomplete disabled if necessary
    - User generated content!!!
      - On any circumstances do not allow insert unsanitazed user generated content into the page. That includes also user generated files ie PDFs, SVGs, CSSes etc. That also includes text entered into the browser address bar.
      - Escape all user generated data even it comes from the backend.
  - Insecure language constructs which should be prevented by static code
    analyzer. If some of them is absolute necessity they should be placed
    into the separate thorously controlled module.
        - Which facilitate usage of XSS[fn:3]
                - document.write
                - document.writeln
                - document.createElement
                - anyElement.innerHTML
                - anyElement.outerHTML
                - anyElement.insertAdjacentHTML
    - Which allows executing an aribitary code[fn:3]
        - anyElement.setAttribute
        - anyElement.onError anyElement.onLoad etc
        - eval
        - Function(...)
        - setInterval("string")
        - setTimeout("string")
        - new Regex("string")
    - Which could cause privelege escalations
        - with
    - Which could cause a fishing attack
        - document.location = variable

### Tools

The best way to make security audit regular is to make fast and cheap and the only way to achieve it is to use automatic or semiautomatic tools. The problem is there are not many tools for frontend security exists.

  * [Wappalyzer. Browser plugin to check technologies used on a page.|https://www.wappalyzer.com]
  * [CSP evaluator|https://csp*evaluator.withgoogle.com/]
  * [Nodesecurity. The tool for dependency checking + static code analyzer|https://nodesecurity.io/]
  * [Snyk. Dependency checker for different languages including JavaScript|https://snyk.io]
  * [Blueclosure. Code analyzer|https://www.blueclosure.com/]
  * [Plugin for eslint. But sadly it's mainly for node.js developing|https://github.com/nodesecurity/eslint*plugin-security]
  * [Skipfish. An active web application security reconnaissance tool|https://tools.kali.org/web-applications/skipfish]
  * [Burp. Automated crawl and scan suite|https://portswigger.net/burp]
  * [OWASP Zed Attack Proxy Project|https://www.owasp.org/index.php/OWASP_Zed_Attack_Proxy_Project]

### Further reading:

#### Links

  * [DOM XSS|http://www.domxss.com/domxss/]
  * [Open Web Application Security Project|https://www.owasp.org/]
  * [OWASP Top Ten|./OWASP_Top_10*2017.pdf]
  * [OWASP Testing guide|./OTGv4.pdf]
  * [CSP Is Dead, Long Live CSP! On the Insecurity of Whitelists and the Future of Content Security Policy|./CSP Is Dead, Long Live CSP.pdf]
  * [Content Security Policy Level 3|https://www.w3.org/TR/CSP3/]
  * [Content Security Policy|https://developers.google.com/web/fundamentals/security/csp/]

#### OWASP cheatsheets

  [AJAX Security Cheat Sheet|https://www.owasp.org/index.php/AJAX_Security_Cheat_Sheet]
  [3rd Party Management cheat sheet|https://www.owasp.org/index.php/3rd_Party_Javascript_Management_Cheat_Sheet]
  [clickjacking Defense Cheat Sheet|https://www.owasp.org/index.php/Clickjacking_Defense_Cheat_Sheet]
  [cross-Site Request Forgery (CSRF) Prevention Cheat Sheet|https://www.owasp.org/index.php/Cross-Site_Request_Forgery_(CSRF)_Prevention_Cheat_Sheet]
  [hTML5 Security Cheat Sheet|https://www.owasp.org/index.php/HTML5_Security_Cheat_Sheet]
  [XSS (Cross Site Scripting) Prevention Cheat Sheet|https://www.owasp.org/index.php/XSS_(Cross_Site_Scripting)_Prevention_Cheat_Sheet]
  [Web Application Security Testing Cheat Sheet|https://www.owasp.org/index.php/Web_Application_Security_Testing_Cheat_Sheet]
  [XSS filter invasion cheat sheet|https://www.owasp.org/index.php/XSS_Filter_Evasion_Cheat_Sheet]
  [Cross Site Scripting Prevention Cheat Sheet|https://www.owasp.org/index.php/XSS_%28Cross_Site_Scripting%29_Prevention_Cheat_Sheet]

[fn:1] Open Web Application Security Project
[fn:2] Content Security Policy
[fn:3] Cross Site Scitpting

> [!INFO] See
> [[Web security topics]]
