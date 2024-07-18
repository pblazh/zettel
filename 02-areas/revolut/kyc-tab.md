---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.18 07:10
tags: [note, project]
---

# KYC tab

## Introduction

The goal of this epic is to improve the existing [KYC tab](KYC%20tab.md#KYC%20tab#KYC%20tab), which is an important part of a back-office and heavily used by KYC and QC agents, but in a quite bad shape.

### Background

[KYC tab](KYC%20tab.md#KYC%20tab#KYC%20tab) is used by KYC an QC agents to analyse the full KYC background of a customer, however they have di---

created: 2024.07.18 07:10

updated: 2024.07.18 07:10

tags:

  - note
---

# KYC tab

> [!INFO] See
fferent goals.

For the KYC agent it is important to be able to get a piece of information missed in the KYC portal, to make a decision is a transaction being processed correct.

For the QC agents it has to be full source of information related to the KYC process of a given user.

## Problem Statement

The goal of this Epic is to following issues:

- Information on the KYC tab is misleading
- Some pieces of information are difficult to find
- KYC tab is inconvenient to use
>

## Desired Outcome

> All users will achieve benefit ‘Z’ by a (unit of measure — %, ratio etc.) when using the new functionality that was introduce by ‘Y’ feature or fixed by solving ‘X’ issue.

## Value to Customer, Business or Other

# Product Requirements

- A KYC agent should be able to easily switch from the KYC transaction in the Portal to the KYC tab and see the most appropriate element / transaction
- A KYC agent should be able to create a new transaction of a desired type manually.
- When and only when KYC transaction could be seen on a portal it has to have a direct link on it.

# Design Requirements

- [KYC tab](KYC%20tab.md) uses a most recent version of UI-kit
- Element entities has to display data in most informative way depending on [Element](Element) and data available
- Every transaction has to be displayed only once. If no, it is to be clear where are different transactions, and there is a duplicate.
- There has to be a bird eye view on a full history of KYC of a user.

# Engineering Requirements

- [KYC tab](KYC%20tab.md) is a micro-frontend and could be deployed independently of the back-office monolith
- It is possible to have an old and a new version simultaneously to do A/B testing

# Feature Impact Table

> Which existing features it is going to impact

# Key Questions & Decisions

# Glossary

## KYC portal

KYC portal is a part in the back-office to process incoming KYC transactions.: <https://backoffice.revolut.codes/kyc/portal>

## KYC tab

The KYC tab is a part of a user profile in the back-office, for example: <https://backoffice.revolut.codes/users/05ac45b0-9f8e-45ed-8e42-8642c8f03be8/kyc>.>

## Element

An element is a type of a check KYC transaction is used for ie. Identity, Right to remain, Address, Age etc

- status expiration date and restrictions in case of some expired element
- remove limit on potential lookalikes 10 cases
- predefined list of reasons when change status of element manually
- display date and **TIME** for the main case
- when source main case is SCORIFY there are no submissions
- METABASE
	- Unique account element in BO -> Mutual devices check, Duplicate account by document number, Duplicate account by personal number, Duplicate account by first_name AND last_name AND birth_date match
	-




> [!INFO] See
> [Projects](Projects)
