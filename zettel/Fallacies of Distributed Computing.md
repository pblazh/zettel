2022-08-0217:21
tags: #CS #system-design

# Fallacies of Distributed Computing
#### Network is reliable
- Start code with a solution what happened if network fails.
- Consider if it is important if failure happened on the way there or during a response
- Consider if it retry could cause problems
- Consider using some message queue solution