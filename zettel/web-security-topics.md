---
aliases:
  - GG
created: 2023.11.11 11:01
updated: 2024.07.18 06:39
tags:
  - note
  - programming
  - security
GG w 57:
---

# Web security topics

## to learn

- TODO Same Origin Policy
- TODO RPO (Relative Path Overwrite)/ataki z użyciem CSS,
- TODO CORS (Cross-Origin Resource Sharing),
- TODO libraries (jQuery, React…)

[security/frontend_security_memo.org][Crucial security related things to remember when developing a frontend](security/frontend_security_memo.org][Crucial%20security%20related%20things%20to%20remember%20when%20developing%20a%20frontend)

[security/candidates_need_to_know.org][Need-to-know list to test candidates on the frontend dev positions](security/candidates_need_to_know.org][Need-to-know%20list%20to%20test%20candidates%20on%20the%20frontend%20dev%20positions)

- Testing for DOM based [Cross Site Scripting](xss.md)
- Testing for JavaScript Execution
- Testing for HTML Injection
- Testing for Client Side URL Redirect
- Testing for CSS Injection
- Testing for Client Side Resource Manipulation
- Test Cross Origin Resource Sharing
- Testing for Cross Site Flashing
- Testing for Clickjacking
- Testing WebSockets
- Test Web Messaging
- Test Local Storage

# Local Storage Problems

Web Storage (localStorage/sessionStorage) is accessible through JavaScript on

the same domain. This means that any JavaScript running on your site will

have access to web storage, and because of this can be vulnerable to

cross-site scripting ([xss](xss.md)) attacks. [xss](xss.md) in a nutshell is a type of

vulnerability where an attacker can inject JavaScript that will run on your

page. Basic [xss](xss.md) attacks attempt to inject JavaScript through form inputs,

where the attacker puts alert('You are Hacked'); into a form to see if it is

run by the browser and can be viewed by other users.

## Prevention

To prevent [xss](xss.md), the common response is to escape and encode all untrusted

data. But this is far from the full story. In 2015, modern web apps use

JavaScript hosted on CDNs or outside infrastructure. Modern web apps include

3rd party JavaScript libraries for A/B testing, funnel/market analysis, and

ads. We use package managers like Bower to import other peoples’ code into

our apps.

What if only one of the scripts you use is compromised? Malicious JavaScript

can be embedded on the page, and Web Storage is compromised. These types of

[xss](xss.md) attacks can get everyone’s Web Storage that visits your site, without

their knowledge. This is probably why a bunch of organizations advise not to

store anything of value or trust any information in web storage. This

includes session identifiers and tokens.

As a storage mechanism, Web Storage does not enforce any secure standards

during transfer. Whoever reads Web Storage and uses it must do their due

diligence to ensure they always send the JWT over HTTPS and never HTTP.

# Cookies Problems

Cookies, when used with the HttpOnly cookie flag, are not accessible through

JavaScript, and are immune to [xss](xss.md). You can also set the Secure cookie flag to

guarantee the cookie is only sent over HTTPS. This is one of the main reasons

that cookies have been leveraged in the past to store tokens or session data.

Modern developers are hesitant to use cookies because they traditionally

required state to be stored on the server, thus breaking RESTful best

practices. Cookies as a storage mechanism do not require state to be stored

on the server if you are storing a JWT in the cookie. This is because the JWT

encapsulates everything the server needs to serve the request.

However, cookies are vulnerable to a different type of attack: cross-site

request forgery ([csrf](csrf.md)). A [csrf](csrf.md) attack is a type of attack that occurs when a

malicious web site, email, or blog causes a user’s web browser to perform an

unwanted action on a trusted site on which the user is currently

authenticated. This is an exploit of how the browser handles cookies. A

cookie can only be sent to the domains in which it is allowed. By default,

this is the domain that originally set the cookie. The cookie will be sent

for a request regardless of whether you are on galaxies.com or

hahagonnahackyou.com.

## Prevention

[csrf](csrf.md) can be prevented by using synchronized token patterns. This sounds

complicated, but all modern web frameworks have support for this.

For example, AngularJS has a solution to validate that the cookie is

accessible by only your domain. Straight from AngularJS docs:

When performing XHR requests, the $http service reads a token from a cookie

(by default, XSRF-TOKEN) and sets it as an HTTP header (X-XSRF-TOKEN). Since

only JavaScript that runs on your domain can read the cookie, your server can

be assured that the XHR came from JavaScript running on your domain. You can

make this [csrf](csrf.md) protection stateless by including a xsrfToken JWT claim:

{ "iss": "http://galaxies.com", "exp": 1300819380, "scopes": ["explorer",

"solar-harvester", "seller"], "sub": "tom@andromeda.com", "xsrfToken":

"d9b9714c-7ac0-42e0-8696-2dae95dbc33e" } Leveraging your web app framework’s

[csrf](csrf.md) protection makes cookies rock solid for storing a JWT. [csrf](csrf.md) can also be

partially prevented by checking the HTTP Referer and Origin header from your

API. [csrf](csrf.md) attacks will have Referer and Origin headers that are unrelated to

your application.

The full article can be found here:

<https://stormpath.com/blog/where-to-store-your-jwts-cookies-vs-html5-web-storage/>

# Tools

- [Helmet: express security headers](https://github.com/helmetjs/helmet)
