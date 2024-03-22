---
created: 2023.11.03 06:06
updated: 2024.02.21 06:12
---

#note #hint #kubernetes

# Kubernetes

- **kubectl get --help**
    - **kubectl get pods -w** - get pods and watch changes
    - **kubectl get deployments** - get deployments
    - **kubectl get events --watch-only** - log events
    - **kubectl get all** - get pods, deployments, services etc
- **kubectl describe --help**
    - **kubectl describe pod *NAME*** - print out information about a pod
    - **kubectl describe deployment *NAME*** - --//-- deployment
- **kubectl delete --help**
    - **kubectl delete pod *NAME*** - delete a pod
    - **kubectl delete deployment *NAME*** - delete a deployment
- **kubectl logs --helps**
    - **kubectl logs deployment *NAME* --follow --tail 1** - follow logs starting from the last entry
    - **kubectl logs pod *POD_NAME* -c *CONTAINER*** - print out logs from a specific container inside a running pod
    - **kubectl logs pod *POD_NAME* --all-containers=true** - print out logs from all containers
- **kubectl expose --help** creates an ClusterIP service
    - **kubectl expose deployment *NAME* --port 8888** - exposes port 8888 of deployment NAME and ClusterIP type
    - **kubectl expose deployment/*NAME* --port 8888 --name *SERVICE_NAME* --type NodePort** - exposes port 8888 of deployment NAME externally
- **kubectl exec -it *POD_NAME* *CMD*** - execute a command in a running pod
- **kubectl rollout restart deployment *NAME*** - update docker images

### Configuration helpers

- **kubectl api-resources** - get api *Kinds*
- **kubectl explain service --recursive** - explain all the possible configuration keys for service and their types
- **kubectl explain service.spec** - explain in details all the possible configuration keys for service
- **kubectl explain service.spec.type** - explain in details one key of the configuration
- **kubectl create deployment httpenv --image=bretfisher/httpenv --dry-run=client -o yaml** - generate yaml
- **kubectl apply -f ./config.yaml** - apply config

> [!INFO] See
> [[Hints]]
