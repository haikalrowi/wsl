#!/bin/bash

: 'start'
START=$(cat /sys/class/net/eth0/statistics/rx_bytes)
sudo --validate

: '
[devcontainers/features]
https://github.com/devcontainers/features/tree/HEAD/src/common-utils
https://github.com/devcontainers/features/tree/HEAD/src/node
'
(
DFCU=~/.dfcu &&
git clone --no-checkout --filter=blob:none --depth 1 https://github.com/devcontainers/features.git $DFCU &&
cd $DFCU
git checkout HEAD src/common-utils &&
rm -rf src/common-utils/bin src/common-utils/scripts &&
sudo INSTALLZSH="false" \
INSTALLOHMYZSH="false" \
INSTALLOHMYZSHCONFIG="false" \
UPGRADEPACKAGES="false" \
bash src/common-utils/install.sh
git checkout HEAD src/node &&
sudo NODEGYPDEPENDENCIES="false" \
NPMVERSION="latest" \
bash src/node/install.sh
)

: '
[bun]
https://bun.com/docs/installation#installation
curl -fsSL https://bun.com/install | bash
'

: '
[playwright]
https://playwright.dev/docs/browsers#chromium-headless-shell
'
bash -c "npx --yes playwright install chromium --with-deps --only-shell"

: '
[cloudflared]
https://developers.cloudflare.com/tunnel/advanced/local-management/create-local-tunnel/#1-download-and-install-cloudflared
'
sudo mkdir -p --mode=0755 /usr/share/keyrings
curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg | sudo tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null
echo "deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared any main" | sudo tee /etc/apt/sources.list.d/cloudflared.list
sudo apt-get update && sudo apt-get install cloudflared

: '
[uv, python]
https://docs.astral.sh/uv/getting-started/installation/#standalone-installer
https://docs.astral.sh/uv/guides/install-python/#getting-started
'
curl -LsSf https://astral.sh/uv/install.sh | sh
bash -c "uv python install"

: '
[poetry]
https://python-poetry.org/docs/#installing-with-the-official-installer
'
curl -sSL https://install.python-poetry.org | python3 -

: '
[brew]
https://brew.sh/
https://docs.brew.sh/Homebrew-on-Linux
(
sudo apt-get install -y build-essential procps curl file git
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
eval "$(/home/linuxbrew/.linuxbrew/bin/brew shellenv)"
echo 'eval "$(/home/linuxbrew/.linuxbrew/bin/brew shellenv)"' >> ~/.bashrc
)
'

: '
[gh]
https://github.com/cli/cli/blob/trunk/docs/install_linux.md#debian
https://cli.github.com/manual/gh_auth_login
https://cli.github.com/manual/gh_auth_setup-git
'
(
(type -p wget >/dev/null || (sudo apt update && sudo apt install wget -y)) \
&& sudo mkdir -p -m 755 /etc/apt/keyrings \
&& out=$(mktemp) && wget -nv -O$out https://cli.github.com/packages/githubcli-archive-keyring.gpg \
&& cat $out | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
&& sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
&& sudo mkdir -p -m 755 /etc/apt/sources.list.d \
&& echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
&& sudo apt update \
&& sudo apt install gh -y
gh auth login
gh auth setup-git
git config --global user.name "$(gh api user --jq .login)"
git config --global user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
)

: '
[docker]
https://docs.docker.com/get-docker/engine/#install
https://docs.docker.com/engine/install/linux-postinstall/
'
(
curl -fsSL https://get.docker.com | sudo sh
sudo groupadd docker
sudo usermod -aG docker $USER
newgrp docker
docker run hello-world
)

: 'end'
END=$(cat /sys/class/net/eth0/statistics/rx_bytes)
echo "$(( (END-START)/1024/1024 )) MB"
