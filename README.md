# wsl

<details>
<summary>
</summary>

- [<img src="https://icons.duckduckgo.com/ip3/grep.app.ico" width="32" height="32" />](https://grep.app/)
- [<img src="https://icons.duckduckgo.com/ip3/prettier.io.ico" width="32" height="32" />](https://prettier.io/playground)
  [<img src="https://icons.duckduckgo.com/ip3/play.ruff.rs.ico" width="32" height="32" />](https://play.ruff.rs/)
  [<img src="https://icons.duckduckgo.com/ip3/dprint.dev.ico" width="32" height="32" />](https://dprint.dev/playground#plugin/shfmt)
- [<img src="https://icons.duckduckgo.com/ip3/play.tailwindcss.com.ico" width="32" height="32" />](https://play.tailwindcss.com/)
  [<img src="https://icons.duckduckgo.com/ip3/colors.eva.design.ico" width="32" height="32" />](https://colors.eva.design/)
  [<img src="https://icons.duckduckgo.com/ip3/omatsuri.app.ico" width="32" height="32" />](https://omatsuri.app/)
- [<img src="https://icons.duckduckgo.com/ip3/pastes.dev.ico" width="32" height="32" />](https://pastes.dev/)
  [<img src="https://icons.duckduckgo.com/ip3/req.new.ico" width="32" height="32" />](https://req.new/)
  [<img src="https://icons.duckduckgo.com/ip3/it-tools.tech.ico" width="32" height="32" />](https://it-tools.tech/)
  [<img src="https://icons.duckduckgo.com/ip3/cobalt.tools.ico" width="32" height="32" />](https://cobalt.tools/)
- [<img src="https://icons.duckduckgo.com/ip3/colab.research.google.com.ico" width="32" height="32" />](https://colab.research.google.com/)
  [<img src="https://icons.duckduckgo.com/ip3/google.com.ico" width="32" height="32" />](https://google.com/ai?q=.)
  [<img src="https://icons.duckduckgo.com/ip3/search.brave.com.ico" width="32" height="32" />](https://search.brave.com/ask?q=.)
  [<img src="https://icons.duckduckgo.com/ip3/chat.mistral.ai.ico" width="32" height="32" />](https://chat.mistral.ai/chat?q=.)
  [<img src="https://icons.duckduckgo.com/ip3/perplexity.ai.ico" width="32" height="32" />](https://perplexity.ai/?q=.)
  [<img src="https://icons.duckduckgo.com/ip3/chatgpt.com.ico" width="32" height="32" />](https://chatgpt.com/?q=.)
- [<img src="https://icons.duckduckgo.com/ip3/google.com.ico" width="32" height="32" />](https://google.com/search?q=translate)
  [<img src="https://icons.duckduckgo.com/ip3/bing.com.ico" width="32" height="32" />](https://bing.com/search?q=translate)

---

- https://grokipedia.com/page/Backus%E2%80%93Naur_form
- https://github.com/open-source/github-secure-open-source-fund/projects#:~:text=What%20are%20all%20the%20projects
- https://code.claude.com/docs/en/settings#exceptions-to-managed-settings-precedence

</details>

## on windows (powershell)

### `%USERPROFILE%\.wslconfig`

- ```md
  [wsl2]
  memory=3GB
  processors=6
  swap=4GB
  kernelCommandLine=sysctl.vm.swappiness=10

  guiApplications=false
  gpuSupport=false
  nestedVirtualization=false
  telemetry=false
  networkingMode=mirrored
  ```

- https://learn.microsoft.com/en-us/windows/wsl/wsl-config#wslconfig

### `%USERPROFILE%\.cloud-init\default.user-data`

- ```yaml
  #cloud-config
  users:
    - name: p
      groups: [sudo]
      lock_passwd: false
      passwd: $6$Fkm85PlXFLb5FVWm$Fwt1BCuKkr86UY8VS.ogm6yrN.saXeWaLuFp.Vi9oKG58cUWdb4KnT4W/F6.STLczBFMAe1rm/T7OMST7dMZX1
      shell: /bin/bash
  write_files:
    - path: /etc/wsl.conf
      content: "\n[user]\ndefault=p\n"
      append: true
    - path: /etc/profile.d/run-p.sh
      content: |
        run_p() {
          [ ! -e "/var/tmp/.run-p-$1" ] && sudo -v && {
            type "$1"
            read -r -p "$1 [y/n]: " yn
            [ "$yn" = "y" ] || [ "$yn" = "n" ] && touch "/var/tmp/.run-p-$1"
            [ "$yn" = "y" ] && "$1"
            [ "$yn" = "y" ] || [ "$yn" = "n" ] || run_p "$1"
          }
        }

        p1() {
          mkdir -p ~/p ~/p-work && (cd ~/p && git clone https://github.com/haikalrowi/wsl)
        }

        p2() {
          bash -ci "$(curl -fsSL https://github.com/haikalrowi/wsl/raw/HEAD/install.sh)"
        }

        run_p p1
        run_p p2
  ```

- https://docs.cloud-init.io/en/latest/reference/datasources/wsl.html
- https://docs.cloud-init.io/en/latest/reference/modules.html
- https://docs.cloud-init.io/en/latest/reference/examples.html

### allow wsl inbound connections

- ```md
  Set-NetFirewallHyperVVMSetting -Name '{40E0AC32-46A5-438A-A0B2-2B479E8F2E90}' -DefaultInboundAction Allow
  ```

- https://learn.microsoft.com/en-us/windows/wsl/networking

### open vscode

- ```md
  New-Item -Path "$env:APPDATA\Code\User" -ItemType Directory; Invoke-WebRequest -Uri "https://github.com/haikalrowi/wsl/raw/HEAD/.vscode/settings.json" -OutFile "$env:APPDATA\Code\User\settings.json"; code --install-extension ms-vscode-remote.remote-wsl; code --remote wsl+default
  ```

### unregister wsl and remove vscode user data

- ```md
  wsl --shutdown; wsl --unregister Ubuntu; Remove-Item -Path "$env:APPDATA\Code", "$env:USERPROFILE\.vscode" -Recurse
  ```

<details>
<summary>
</summary>

- ```md
  wsl --shutdown
  ```

- ```md
  wsl --unregister Ubuntu
  ```

- ```md
  Remove-Item -Path "$env:APPDATA\Code", "$env:USERPROFILE\.vscode" -Recurse
  ```

</details>

- https://learn.microsoft.com/en-us/windows/wsl/basic-commands
- https://code.visualstudio.com/docs/setup/uninstall#_clean-uninstall

### remove zed user data

- ```md
  Remove-Item -Path "$env:APPDATA\Zed", "$env:LOCALAPPDATA\Zed" -Recurse
  ```

- https://zed.dev/docs/uninstall#removing-user-data-optional-1

## on wsl (bash)

### `git` to `.zip`

- ```
  python3 -c 'import os,subprocess,zipfile;git=lambda*arguments:subprocess.check_output(("git",)+arguments,text=True).strip();repository=os.path.basename(git("rev-parse","--show-toplevel"));branch=git("branch","--show-current").replace("/","-")or"branch";name=f"{repository}-{branch}.zip";zip_file=zipfile.ZipFile(name,"w",zipfile.ZIP_DEFLATED,compresslevel=9);[zip_file.write(path)for path in git("ls-files","--cached","--others","--exclude-standard").splitlines()if path!=name and os.path.exists(path)];zip_file.close()'
  ```

- ```
  python3 -c 'import os,subprocess,zipfile;git=lambda*arguments:subprocess.check_output(("git",)+arguments,text=True).strip();repository=os.path.basename(git("rev-parse","--show-toplevel"));branch=git("branch","--show-current").replace("/","-")or"branch";name=f"{repository}-{branch}.zip";zip_file=zipfile.ZipFile(name,"w",zipfile.ZIP_DEFLATED,compresslevel=9);[zip_file.write(path)for path in git("diff","--name-only","--relative","HEAD").splitlines()if path!=name and os.path.exists(path)];zip_file.close()'
  ```

### `git` commit staged by top-level name

- ```
  python3 -c 'import os,subprocess;git=lambda*arguments,environment=None:subprocess.check_output(("git",)+arguments,text=True,env=environment).strip();user_name,user_email,tree,index=git("log","-1","--format=%an"),git("log","-1","--format=%ae"),git("write-tree"),os.path.join(git("rev-parse","--absolute-git-dir"),"index.commit");environment={**os.environ,"GIT_INDEX_FILE":index};[git("read-tree","HEAD",environment=environment)+git("reset","--quiet",tree,"--",f":/{name}",environment=environment)+git("-c",f"user.name={user_name}","-c",f"user.email={user_email}","commit","--message",name,environment=environment)for name in git("diff-tree","-z","--name-only","HEAD",tree).split("\0")if name];os.path.exists(index)and os.remove(index)'
  ```

### `image/*` to `.avif`

- ```md
  node -e '!require("node:child_process").execFileSync("pnpm",["add","--save-dev","sharp"],{stdio:"inherit"})&&(fileSuffixes=["jpeg","png","webp"].map(format=>require("sharp").format[format].input.fileSuffix).flat())&&require("node:fs").readdirSync(process.argv[1]).forEach(file=>(filePath=require("node:path").resolve(process.argv[1],file))&&(fileExtension=require("node:path").extname(filePath))&&fileSuffixes.includes(fileExtension.toLowerCase())&&!console.log(filePath)&&require("sharp")(filePath).avif({quality:50,effort:7}).toFile(filePath.replace(fileExtension,".avif")))' ./
  ```

### mcp

- ```md
  CLAUDE="$(ls -d ~/.vscode-server/extensions/anthropic.claude-code-*/resources/native-binary/claude | sort -V | tail -1)"
  "$CLAUDE" --version
  ```

- ```md
  CLAUDE="$(ls -d ~/.vscode-server/extensions/anthropic.claude-code-*/resources/native-binary/claude | sort -V | tail -1)"
  "$CLAUDE" mcp add --transport http Slack https://mcp.slack.com/mcp --header "Authorization: Bearer xoxp-..."
  "$CLAUDE" mcp add --transport http Shopify https://setup.shopify.com/mcp
  "$CLAUDE" mcp add --transport http Storyblok https://mcp.storyblok.com/mcp
  "$CLAUDE" mcp add --transport http Cloudflare https://mcp.cloudflare.com/mcp
  ```

- https://claude.com/marketplace/plugins/slack-connector
- https://claude.com/marketplace/plugins/shopify
- https://www.storyblok.com/docs/tooling/mcp-server/setup
- https://claude.com/marketplace/plugins/cloudflare-connector

### docker

- ```md
  docker run --rm --interactive --tty ubuntu
  ```

- ```md
  docker run --rm --interactive --tty ubuntu bash -ci "
  DEBIAN_FRONTEND=noninteractive apt-get update
  DEBIAN_FRONTEND=noninteractive apt-get install -y sudo curl git
  exec bash
  "
  ```

- ```md
  sudo systemctl stop docker docker.socket containerd
  sudo rm -rf /var/lib/docker /var/lib/containerd
  sudo systemctl start docker containerd
  ```
