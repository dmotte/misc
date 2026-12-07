# snippets

Some pieces of code I find useful for some reason.

## Bash

- `install -DTvm600 src.txt dst.txt`, `install -Tvm700 src.sh dst.sh`
- `install -vm600 -t ~/.ssh myid_ed25519`
- `install -omyuser -gmygroup -dvm700 mydir`, `install -dv -omyuser -gmygroup mydir`
- `sudo apt-get update && sudo apt-get dist-upgrade -y`, `sudo apt update && sudo apt full-upgrade`
- `tmux new-session -As0`
- `tmux setw -g mouse on`
- `eval "$(ssh-agent)"`, `ssh-add -t1800` (30 minutes), `ssh-add -l`, `eval "$(ssh-agent -k)"`
- `git init -bmain myrepo`, `git init --bare -bmain myrepo.git`
- `git log --graph --oneline`
- `git fsck --strict`
- `git clone --depth=1 ...`
- `git tag v1.2.3 && git push --tags`
- `git diff --no-index dir1/ dir2/`
- `git diff --cached > my.patch`, `git apply my.patch`
- `git diff --quiet HEAD^ HEAD -- .`
- `git clean -dfnX`
- `git remote set-url origin git@github.com:octocat/hello-world.git`
- `git config --global credential.helper "cache --timeout=$((10*365*24*60*60))"`
- `git lfs track '*.mp3'`, `git lfs ls-files`
- `reporoot=$(git rev-parse --show-toplevel)`
- `latest_commit=$(git rev-parse HEAD)`
- `git branch -a`, `git fetch --prune` (to delete any remote-tracking branches that no longer exist on the remote)
- `grep -IRi --exclude-dir=.git pattern`
- `tig`, `tig blame myfile.txt`
- `type python3`
- `unset HISTFILE`
- `unset -- "${!MYAPP_@}"`
- `tar -cvzf myarchive.tar.gz mydir`, `tar -xvzf myarchive.tar.gz`, `tar -tvzf myarchive.tar.gz`
- `tar -cvzf myarchive.tar.gz -g snapshot.snar -C mydir .`, `tar -xvzf myarchive.tar.gz -g snapshot.snar -C mydir`
- `curl -fsSL https://httpbin.org/base64/Zm9vYmFy`, `wget -qO- https://httpbin.org/base64/Zm9vYmFy`
- `curl --skip-existing -fLO https://...`, `curl -fLo target.zip https://...`
- `curl -I https://example.com/`, `curl -i https://example.com/`
- `curl -I --rate 1/s 'http://192.168.0.123/req[00-99]'`
- `curl -Z --parallel-max 5 --limit-rate 1K -o/dev/null 'http://192.168.0.123/image.png?req=[00-99]'`
- `hey -n 100 -c 1 -q 20 -o csv 'http://192.168.0.123/'`
- `top` and then press `xcV`. Then `W` to save the config
- `cd "$(dirname "$0")"` or `basedir=$(dirname "$0")`, useful in a _Bash_ script
- `lsblk -S`, `lsblk -N`, `lsblk -a`, `lsblk -af`, `lsblk -JOa`
- `sudo blkid -sUUID -ovalue /dev/sdb1`
- `ffmpeg -ss 01:37 -t 10 -i input.mp4 -c copy -avoid_negative_ts make_zero output.mp4`, `ffmpeg -ss 01:37 -to 01:47 -i input.mp4 -c copy -avoid_negative_ts make_zero output.mp4`
- `ffmpeg -i input.mp4 -c:v libx265 -crf 26 -preset medium -c:a aac -b:a 128k output.mp4`
- `ffmpeg -i input.jpg -vf 'scale=iw*1/2:ih*1/2' output.jpg`
- `( ow=640; oh=360; ffmpeg -i input.mp4 -vf "scale=$ow:$oh:force_original_aspect_ratio=decrease,pad=$ow:$oh:(ow-iw)/2:(oh-ih)/2" output.mp4 )`
- `for i in *.mp3; do echo "$i"; ffmpeg -i "$i" -af volumedetect -vn -sn -dn -f null /dev/null 2>&1 | grep -E '^\[Parsed_volumedetect.+_volume: .+$'; done`
- `ffmpeg -i input.mp3 -filter:a 'dynaudnorm=p=0.9:s=5' output.mp3`
- `ffmpeg -i input.mp3 -map 0:a -c:a copy -map_metadata -1 output.mp3`
- `watch -n.2 date`, `watch -pn3 'date && sleep 2'`, `watch ip -c a`
- `scp myfile.txt myuser@192.168.0.123:~/myfile.txt`, `scp -r mydir myuser@192.168.0.123:`
- `ipfs daemon &`, `jobs`, `fg 1`, `kill %1`
- `setsid ping localhost > myoutput.txt`, `pgrep -fx 'ping localhost'`, `pkill -fx 'ping localhost'`, `setsid sleep infinity >/dev/null 2>&1`
- `pgrep -fxu"$EUID" '^python3 '"$HOME"'/myscript\.py$'`
- `find mydir -mindepth 1 -printf '%y %T@ %#m %s %P\n' | LC_ALL=C sort -k5`
- `find mydir -type d -printf 'DIR -1 %P/\n' -o -type f -printf '%T@ %s %P\n' | LC_ALL=C sort -k3`
- `find . -type f -exec sha256sum {} +`
- `tree -apughD --inodes`
- `find . | grep -i pattern`, `find . -iname '*pattern*'`
- `find . \( \( -type d \! -perm 755 \) -o \( -type f \! -perm 644 \) \) -exec ls -dl {} +`
- `find . \( -type d -perm 775 -exec chmod -v 755 {} \; \) -o \( -type f -perm 664 -exec chmod -v 644 {} \; \)`
- `git ls-files --full-name '*pattern*'`
- `files=$(git ls-files) && echo "$files" && echo && echo "$files" | xargs -rd\\n head -n1000`
- `cp -Rvt/media/destdisk /media/sourcedisk/mydir`
- `cp -RTipv mydir mydir-copy`
- `ss -tulpn`
- `ip neigh`, `cat /proc/net/arp`
- `ip route get 1.1.1.1 | sed -En 's/^.+ dev ([^ ]+) .+$/\1/p'`
- `rfkill list`, `rfkill unblock 0`
- `df -h`
- `free -htvw`
- `du -sh`
- `od -An -vtx1 /etc/os-release`, `od -Ax -tx1z /etc/os-release`
- `file -b --mime-type myfile.txt`, `xdg-mime query filetype myfile.txt`
- `stat -c%Y myfile.txt`, `stat -c%s myfile.txt`
- `(cd mydir && zip -r myarchive.zip mysubdir)`, `(cd mydir && zip -r myarchive.zip .)`, `unzip -oq myarchive.zip -d mydir`, `unzip -l myarchive.zip`, `unzip -Zv myarchive.zip`
- `7z a myarchive.7z mydir`, `7z a myarchive.zip mydir`, `7z a dummy -tzip -so mydir > myarchive.zip`
- `7z e myarchive.7z mydir/myfile.txt -so`, `7z e myarchive.7z -aoa -osomedir 'mydir/*.txt'`
- `7z l myarchive.7z`
- `7z x -aoa myarchive.7z`, `7z x myarchive.7z -osomedir`, `7z x myarchive.7z -o\*`
- `date -ur myfile.txt +%Y-%m-%d-%H%M%S`, `date +%s`, `date +%s.%N`, `date -Ins`
- `printf '2020-01-01 + %s days\n' {0..100} | date -f- +'%Y-%m-%d %a'`
- `less myfile.txt`
- `last`, `lastb`, `lastlog`, `who -Ha /var/log/wtmp`
- `IFS= read -rsp 'Password: ' MYPASSWORD && export MYPASSWORD`, `set -o ignoreeof; exit() { echo 'Use "builtin exit" to exit'; }`
- `read -rsp 'Press ENTER to continue...'; echo`
- `diff -s --color <(ls -l) <(ls -la)`
- `ps -aux --sort -pcpu | head -n10`
- `strings /proc/1234/environ | grep -i MY_ENV_VAR`
- `export SSH_AUTH_SOCK=/run/user/$UID/keyring/ssh`
- `SSH_AUTH_SOCK= ssh myuser@192.168.0.123` (then you can press `Enter ~ .` to disconnect)
- `python3 -mhttp.server`
- `php -S127.0.0.1:8080`, `php -S127.0.0.1:8080 -tmydir`
- `php -a`
- `dig @ns1.example.com www.example.com`
- `git pull --no-edit && git add . && { git commit "-m$(date +%s)" || :; } && git push`
- `find . -type d -name .git -prune -printf '%h\n'`, `find . -type d -exec test -d '{}/.git' \; -prune -print`
- `git describe --tags --exact-match`, `git describe --tags --dirty`
- `[ -z "$(git status -s)" ]`
- `git reset --soft HEAD^ && git push --force`
- `git log --follow --format=%H myfile.txt | while IFS= read -r i || [ -n "$i" ]; do echo -n "$i,$(git show -s --format=%aI "$i"),"; grep -ci 'mypattern' <(git cat-file -p "$i:./myfile.txt"); done`
- `ssh-keygen -ted25519 -Cmydevice -f ~/.ssh/id_ed25519`, `ssh-keygen -trsa -b4096 -Cmydevice -f ~/.ssh/id_rsa`
- `ssh-keygen -yf ~/.ssh/id_ed25519`
- `ssh-copy-id myuser@192.168.0.123`
- `ssh-keyscan -Hqted25519 -p2222 192.168.0.123` (always double-check retrieved host keys!)
- `ssh-keygen -R'[myserver.example.com]:2222'`
- `ssh-keygen -lf<(cat /etc/ssh/ssh_host_*_key.pub)`, `ssh-keygen -lF'[192.168.0.123]:2222'`
- `ansible-playbook -Kk -i hosts.yml playbook.yml -t tags --list-tasks`
- `while IFS= read -r line || [ -n "$line" ]; do echo "line: ${line@Q}"; done < <(printf '%s' "$content")`
- `withprefix() { while IFS= read -r i || [ -n "$i" ]; do echo "$1$i"; done }`
- `echo Message | mail -s Subject recipient@example.com`
- `iostat -o JSON`
- `S_COLORS=always watch -dpn.5 --color iostat`
- `systemctl -a | grep -Fi myunit` (`-a` = also dead ones), `systemctl list-unit-files | grep -Fi myunit` (also disabled ones)
- `systemctl is-active -q myunit; echo $?`
- `systemctl list-timers`
- `systemd-analyze calendar '*-*-* 6,18:00' --iterations 10`
- `logger -tmytag -p4 'Some warning'`, `echo '<3>Some error' | logger -stmytag --prio-prefix`
- `: "${myvar:=myvalue}"`, `export MY_ENV_VAR="${MY_ENV_VAR:-myvalue}"`, `: "${MY_ENV_VAR:?}"`
- `socat - TCP:example.com:80`
- `socat UNIX-LISTEN:/tmp/my.sock,mode=666,fork,unlink-early -`, `date | socat - UNIX-CONNECT:/tmp/my.sock`
- `export XDG_RUNTIME_DIR=/run/user/$UID` to use `systemctl --user` as a linger-enabled user
- `nano -Sav myfile.txt`, `nano -PSacv mybook.txt`, `vim -R myfile.txt`
- `nano -AEJ80 -ST4 -ailmq myfile.txt`
- `vboxmanage startvm myvm --type=headless`
- `vboxmanage controlvm myvm acpipowerbutton`
- `vboxmanage modifyvm myvm --natpf1 HTTP,tcp,127.0.0.1,8080,,80` (if VM is powered off), `vboxmanage controlvm myvm natpf1 HTTP,tcp,127.0.0.1,8080,,80` (if VM is running)
- `while IFS= read -r i; do vboxmanage controlvm myvm keyboardputstring "$i"; vboxmanage controlvm myvm keyboardputscancode 1C 9C; done`
- `vboxmanage getextradata global GUI/SuppressMessages`, `vboxmanage setextradata global GUI/SuppressMessages all`
- `echo 'Hello $USER!' | envsubst`
- `sudo tcpdump -w/tmp/mycapture.pcap`, `termshark /tmp/mycapture.pcap`, `tail -fc+1 /tmp/mylivecapture.pcap | termshark`
- `curl -fsSL https://sh.rustup.rs/ | RUSTUP_INIT_SH_PRINT=arch bash`
- `bash <(curl -fsSL https://sh.rustup.rs/) -y && . ~/.cargo/env`, `rustup check`, `rustup update`, `cargo install rust-script`
- `export RUSTUP_HOME=~/my-portable-rust/rustup CARGO_HOME=~/my-portable-rust/cargo`, `bash <(curl -fsSL https://sh.rustup.rs/) -y --no-modify-path`, `~/my-portable-rust/cargo/bin/cargo run`
- `mkfifo mypipe; while :; do date | tee mypipe; done`
- `date | curl -sSXPOST "https://api.telegram.org/bot${1#bot}/sendMessage" --data-urlencode 'link_preview_options={"is_disabled":true}' -dchat_id="$2" --data-urlencode text@- --fail-with-body -w'\n'`
- `for i in 192.168.0.1{01..19}; do ping "$i" & done | grep -i 'bytes from .*: icmp_seq='`
- `for i in var_01 VAR_02; do IFS= read -rsp "$i: " "${i?}"; if [[ "$i" = [[:upper:]]* ]]; then export "${i?}"; fi; done`
- `shuf -en1 Alice Bob Carl`, `shuf -i1-10 -n1`
- `tr -cd '0-9A-Za-z' < /dev/random | head -c64; echo`, `tr -cd ' -~' < /dev/random | head -c64; echo`, `tr -cd '0-9a-f' < /dev/random | for i in {1..10}; do head -c8; echo; done | LC_ALL=C sort -u | shuf`
- `myvar=$'string \\ with\nsome\nspecial \'chars\' to "escape"'; echo "${myvar@Q}"`
- `.venv/bin/python3 -mpip install -Ur requirements.txt --progress-bar=off`, `.venv/bin/python3 -mpip list -o`
- `escape_if_any() { echo "${1:+${1@Q}}"; }`
- `json_min_escape() { jq -c . | jq -Rrs 'rtrimstr("\n") | @json'; }`
- `arr=(one two 'three four'); escaped_items=("${arr[@]@Q}"); echo "${escaped_items[0]}"; escaped_str="${arr[*]@Q}"; echo "$escaped_str"`
- `bash -ec 'echo "${0@Q} - ${*@Q}"' _ hey 'hello world'`
- `mapfile -t arr < <(echo 'hey "hello world"' | xargs -n1)`
- `printf '%s\n' "${arr[@]}"`
- `vlc -vvv -Idummy --no-audio screen:// --screen-fps=10 --sout='#transcode{vcodec=MJPG,scale=0.5}:standard{access=http,mux=mpjpeg,dst=:8080/}' --sout-http-mime='multipart/x-mixed-replace;boundary=--7b3cc56e5f51db803f790dad720ed50a' --live-caching=100`
- `modprobe -r mymod01 mymod02`, `printf 'blacklist %s\n' mymod01 mymod02 > /etc/modprobe.d/50-blacklist-mymod.conf`
- `printf 'blacklist %s\n' uas usb_storage > /etc/modprobe.d/50-blacklist-usb-storage.conf`
- `bind -x '"\e": mycommand'`
- `sudo iptables -nvL`
- `sudo iptables -t nat -F OUTPUT`
- `curl -fsS https://api.ipify.org/`
- `ping my.dns.domain.10-0-0-1.nip.io`, `ping my.dns.domain.lvh.me`
- `socat TCP4-LISTEN:9000,fork,reuseaddr /dev/null`, `dd if=/dev/zero bs=1M count=1024 status=progress | socat - TCP:192.168.0.2:9000`
- `curl -fLo ~/.local/bin/proot https://proot.gitlab.io/proot/bin/proot && chmod -v +x ~/.local/bin/proot`
- `curl -fLo ~/.local/bin/kubectl "https://dl.k8s.io/release/$(curl -fsSL https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" && chmod -v +x ~/.local/bin/kubectl`
- `curl -fL https://get.helm.sh/helm-v3.17.2-linux-amd64.tar.gz | tar -xvz --strip-components=1 -C ~/.local/bin linux-amd64/helm`
- `curl -fL https://github.com/derailed/k9s/releases/download/v0.40.10/k9s_Linux_amd64.tar.gz | tar -xvzC ~/.local/bin k9s`
- `curl -fL https://downloads.rclone.org/rclone-current-linux-amd64.zip | bsdtar -xOf- 'rclone-*-linux-amd64/rclone' | install -Tv /dev/stdin ~/.local/bin/rclone`
- `curl -fL https://github.com/restic/restic/releases/latest/download/restic_0.18.0_linux_amd64.bz2 | bunzip2 -c | install -Tv /dev/stdin ~/.local/bin/restic`
- `curl -fLo/tmp/rustdesk.deb https://github.com/rustdesk/rustdesk/releases/download/1.4.2/rustdesk-1.4.2-x86_64.deb && sudo apt-get update && sudo apt-get install -y libegl1 /tmp/rustdesk.deb`
- `rustdesk --get-id`, `sudo rustdesk --password MyPassword1234` (while RustDesk is running)
- `sudo dd if=/dev/mmcblk2 status=progress | gzip -c | split -b4GB - mmcblk2.img.gz.part`
  - `md5sum mmcblk2.img.gz.part* > MD5SUMS`
  - `cat mmcblk2.img.gz.part* | gunzip -c | sudo dd of=/dev/mmcblk2 status=progress`
- `hdparm -I /dev/sdb` (check that it says `not frozen`), `hdparm --user-master u --security-set-pass p /dev/sdb`, `hdparm --user-master u --security-erase p /dev/sdb`, `hdparm --user-master u --security-erase-enhanced p /dev/sdb`, `blkdiscard /dev/sdb`, `hdparm -I /dev/sdb | grep -A10 Security:` (check that it says `not enabled`, otherwise you still have user/pass set)
- `sudo parted /dev/sdb -s 'mklabel gpt mkpart "" 0% 100%'`, `sudo mkfs.ext4 /dev/sdb1 -L mylabel`
- `geteltorito -o boot.img source.iso`
- `fallocate -vl1G myimage.img`
- `dd if=/dev/random of=myimage.img bs=1M count=1024 status=progress`
- `sudo shred -vn1 /dev/mmcblk0`
- `losetup -LPfr --show myimage.img`, `losetup -L --show loop0 myimage.img`, `losetup -a`, `losetup`, `losetup -J --output-all`, `losetup -d loop0`
- `gzip -tv myfile.txt.gz`
- `dpkg -s python3`, `dpkg -l | grep -Fi pyth`
- `comm --nocheck-order --total <(echo -e 'common\nonlyleft') <(echo -e 'common\nonlyright')`
- `yt-dlp -Sres:720 --embed-metadata -o'myvid.%(ext)s' "$myurl"`, `yt-dlp -f'ba[acodec^=mp3]/ba/b' -x --audio-format=mp3 --embed-metadata -o'mysong.%(ext)s' "$myurl"`
- `install -DTv <(echo -e '#!/bin/bash\nexec "$(realpath "$(dirname "$0")/../Scripts/python")" "$@"') .venv/bin/python3`
- `shred -u myfile.txt`
- `age -a -R ~/.ssh/id_ed25519.pub`, `age -d -i ~/.ssh/id_ed25519`
- `age -R ~/.ssh/id_ed25519.pub -o myarchive.zip.age myarchive.zip`, `age -d -i ~/.ssh/id_ed25519 -o myarchive.zip myarchive.zip.age`
- `gpg -ac --cipher-algo=AES256 --no-symkey-cache -o encrypted.asc <(date)`, `gpg -d --no-symkey-cache encrypted.asc`
- `gpg -c --cipher-algo=AES256 --no-compress --no-symkey-cache -o encrypted.gpg myarchive.zip`, `gpg -d --no-symkey-cache encrypted.gpg | sha256sum`
- `date | gpg -ac --batch --cipher-algo=AES256 --no-symkey-cache --passphrase-file=<(echo MyPassphrase) -o encrypted.asc`, `gpg -d --batch --no-symkey-cache --passphrase=MyPassphrase encrypted.asc | sha256sum`
- `gpg --list-packets encrypted.asc`, `gpg -q --list-packets encrypted.asc >/dev/null`
- `gpgconf -v --list-options gpg-agent`
- `echo -e 'default-cache-ttl 0\nmax-cache-ttl 0' >> ~/.gnupg/gpg-agent.conf && gpgconf --reload`
- `rsync -Phavn --delete --stats ~/sourcedir/ ~/targetdir/` (trailing slashes needed!)
- `exec 3<<<mypassword; restic -r my-restic-repo -p/dev/fd/3 init; exec 3<&-`
  - `env -C myfiles restic -r "$(realpath my-restic-repo)" -p<(echo mypassword) backup -vn --skip-if-unchanged .`
  - `export RESTIC_REPOSITORY="$(realpath my-restic-repo)" RESTIC_PASSWORD=mypassword`
  - `restic snapshots`, `restic ls -l latest`, `restic check --read-data`
  - `restic restore latest --delete -vvt myfiles --dry-run`
  - `restic dump latest / -t myarchive.tar`
  - `restic -r sftp://myuser@192.168.0.123:2222//my-restic-repo snapshots`
  - `mkdir -v mymountpoint && restic mount mymountpoint`, `cat mymountpoint/snapshots/latest/myfile.txt`
  - `restic snapshots latest --json | jq -r '.[0].id'`
  - `restic diff --metadata a1b2 c3d4`
  - `GPG_TTY=$(tty) restic --password-command='gpg -dq encrypted.asc' snapshots` (to make `pinentry-curses` work)
- `RCLONE_CONFIG=rclone.conf rclone config`, `rclone config --config=rclone.conf`
- `RCLONE_CONFIG= rclone config file`, `rclone --config= config file`
- `printf '%s\n' '[mygdrive]' 'type = drive' 'client_id = ...' 'client_secret = ' 'scope = drive' 'root_folder_id = ...' 'skip_gdocs = true' > ~/.config/rclone/rclone.conf` (see https://rclone.org/drive/#making-your-own-client-id), `rclone config reconnect mygdrive:`
- `printf '%s\n' '[mycrypt]' 'type = crypt' 'remote = mygdrive' "password = $(echo mypass | rclone obscure -)" >> ~/.config/rclone/rclone.conf`
- `rclone lsf myremote:`
- `rclone --config= lsf -R --format=pst --time-format=unixnano . | sed -E 's/\/;-1;[^;]+$/\/;-1;DIR/' | LC_ALL=C sort -t\; -k1,1`
- `rclone sync -vn --create-empty-src-dirs myremote:/remote-src-dir ./local-dst-dir`
- `rclone --config= sync -vn --create-empty-src-dirs --modify-window=2s ./local-src-dir /media/myuser/MYFAT32`, `rclone --config= sync -vn --create-empty-src-dirs --no-update-{,dir-}modtime ./local-src-dir /media/myuser/MYFAT32`, `rclone --config= sync -vn --create-empty-src-dirs --size-only ./local-src-dir /media/myuser/MYFAT32`
- `rclone --config= sync -Mvn --create-empty-src-dirs --files-from=mylist.txt ./src-dir ./dst-dir`
- `export RCLONE_FTP_PASS=$(IFS= read -rsp 'Password: ' && echo "$REPLY" | rclone obscure -)`, `rclone --config= sync -vn --create-empty-src-dirs ./www :ftp:/ --ftp-host=myserver.example.com --ftp-user=myuser --ftp-ask-password --ftp-explicit-tls --ftp-no-check-certificate --size-only`
- `ssh-keyscan -qp2222 192.168.0.123 >> ~/.ssh/known_hosts` (always double-check retrieved host keys!), `rclone --config= sync -vn --create-empty-src-dirs . :sftp,known_hosts_file=~/.ssh/known_hosts,host=192.168.0.123,port=2222,user=myuser:mydir`
- `rclone check -v --size-only myremote:/remote-src-dir ./local-dst-dir`
- `ssh-keygen -lf<(cat ~/.cache/rclone/serve-sftp/id_*.pub)`
  - `rclone --config= serve -v sftp --dir-cache-time=0 --user=myuser --pass=mypass --read-only .`
  - `rclone --config= serve -v sftp --dir-cache-time=0 --addr=0.0.0.0:2022 --user=myuser --authorized-keys=<(echo 'ssh-ed25519 AAAAC3Nza...') .`
- `rclone --config= serve -v webdav --dir-cache-time=0 --disable-dir-list --addr=unix:///tmp/my.sock .`
- `rclone --config= serve -Lv http --dir-cache-time=0 --disable-zip --read-only --addr=0.0.0.0:8443 --cert=server.crt --key=server.key .`
- `curl -fsSL -H'X-GitHub-Api-Version: 2026-03-10' https://api.github.com/repos/OWNER/REPO/releases/latest | sed -En 's/^  "name": "([^"]+)",$/\1/p'`
- `curl -fsSL https://github.com/octocat.keys`, `curl -fsSL https://gitlab.com/diaspora.keys`
- `ssh -i~/.ssh/myid_ed25519 -oServerAliveInterval=30 -oExitOnForwardFailure=yes myuser@192.168.0.123 -p2222 -NvL127.0.0.1:8080:api.ipify.org:80`
- `ssh -i~/.ssh/myid_ed25519 -oServerAliveInterval=30 -oExitOnForwardFailure=yes myuser@192.168.0.123 -p2222 -NvR0.0.0.0:8080:api.ipify.org:80`
- `ssh -oServerAliveInterval=30 -oExitOnForwardFailure=yes myuser@192.168.0.123 -p2222 -NvL/tmp/my.sock:127.0.0.1:8080`
- `ssh -oServerAliveInterval=30 -oExitOnForwardFailure=yes myuser@192.168.0.123 -p2222 -NvR0.0.0.0:80:/tmp/my.sock`
- `ssh -oServerAliveInterval=30 -NvMS~/.ssh/cm-%C myuser@192.168.0.123`, `ssh -S~/.ssh/cm-%C myuser@192.168.0.123`
- `ssh -oServerAliveInterval=30 -NfMS~/.ssh/cm-%C myuser@192.168.0.123`, `ssh -S~/.ssh/cm-%C myuser@192.168.0.123 -Oexit`
- `ssh -GS~/.ssh/cm-%C myuser@192.168.0.123 | sed -En 's/^ControlPath\s+(.+)$/\1/Ip'`
- `ssh -Jmyjumpuser@myjumphost.example.com:2222 myuser@192.168.0.123`
- `LC_ALL=C grep --color '[^ -~]' myfile.txt`, `LC_ALL=C sed -i 's/[^ -~]/?/g' myfile.txt`
- `sed -Ei 's/^#?force_color_prompt=.*$/force_color_prompt=yes/' ~/.bashrc`
- `sed -Ei 's/^(\s+)#\s*(alias [ef]?grep='\''[ef]?grep --color=auto'\'')/\1\2/' ~/.bashrc`
- `{ base64 -w256 myfile.txt; echo; echo 'Hello, World!'; } | { while IFS= read -r i || [ -n "$i" ]; do [ -n "$i" ] || break; echo "$i"; done | base64 -d | cat -A; cat -A; }`
- `bn=${path##*/}` (similar to `basename "$path"`), `stem=${bn%.*}` (filename stripped of its extension), `dn=${path%/*}` (similar to `dirname "$path"`)
- `gtk-launch myapp.desktop`
- `update-desktop-database -v ~/.local/share/applications`, `xdg-desktop-menu forceupdate`
- `gnome-session-inhibit --app-id org.gnome.Terminal.desktop --reason 'Unsaved work' --inhibit logout:suspend --inhibit-only`
- `dconf watch /`, `dconf dump /`, `dconf write /org/gtk/gtk4/settings/file-chooser/show-hidden true`
- `gsettings list-recursively`, `gsettings list-schemas --print-paths`
- `gsettings describe org.gtk.gtk4.Settings.FileChooser show-hidden`
- `gsettings set org.gtk.gtk4.Settings.FileChooser show-hidden true`
- `powerprofilesctl set power-saver`
- `xdg-mime query default audio/mpeg`, `xdg-mime default vlc.desktop audio/mpeg video/mp4`, `cat ~/.config/mimeapps.list`, `grep '^MimeType=' /usr/share/applications/vlc.desktop`
- `inotifywait -cmqr mydir`, `inotifywait -eMODIFY,ATTRIB,CLOSE_WRITE,MOVE,MOVE_SELF,CREATE,DELETE,DELETE_SELF,UNMOUNT -t10 myfile.log`
- `[ -z "$(lsof +D mydir)" ]`
- `lsof -i`
- `echo 'rename oldname newname' | sftp -b- -oControlPath=~/.ssh/cm-%C -P2222 myuser@192.168.0.123`
- `coproc MYPROC { pinentry-gnome3; }; echo -e 'SETPROMPT My prompt\nGETPIN\nBYE' >&"${MYPROC[1]}"; sed -En 's/^D (.+)$/\1/p' <&"${MYPROC[0]}"`
- `upower -e`, `upower -i /org/freedesktop/UPower/devices/battery_BAT0 | grep -E '^\s+energy-full\S*:'`, `upower -d`, `echo "$(</sys/class/power_supply/BAT0/capacity)%"`
- `fdo_notify() { gdbus call --session --dest=org.freedesktop.Notifications --object-path=/org/freedesktop/Notifications --method=org.freedesktop.Notifications.Notify -- "$1" 0 "$2" "$3" "$4" '[]' '{}' -1; }` (see https://specifications.freedesktop.org/notification-spec/1.3/protocol.html#command-notify), `fdo_notify MyApp folder-open MyTitle MyText`, `fdo_notify MyApp ~/myicon.png MyTitle MyText`
- `zenity --title='Open file' --file-selection`, `zenity --title='Select color' --color-selection`
- `wine reg add 'HKLM\SOFTWARE\MyApp' /v MyValue /t REG_SZ /d MyData /f /reg:64` (the `/reg:64` part is required for Wine, otherwise the value would be created under `HKLM\SOFTWARE\Wow6432Node\...`)
- `inkscape -w 256 -h 256 --export-filename=myimage.png --export-type=png myimage.svg`, `magick favicon.png -define icon:auto-resize=16,24,32,48,64,128,256 favicon.ico`
- `convert -verbose scan-page{01,02,03}.jpg output.pdf`
- `qpdf --empty --pages file01.pdf file02.pdf 1-3 -- output.pdf`, `qpdf file01.pdf output.pdf --rotate=+90`
- `printf '%s\n' GRUB_TIMEOUT_STYLE=countdown GRUB_TIMEOUT=3 | install -Tvm644 /dev/stdin /etc/default/grub.d/50-timeout.cfg && update-grub`
- `fwupdmgr get-updates`
- `udisksctl status`, `udisksctl loop-setup -rf myimage.img`, `udisksctl mount -b /dev/loop0 -o ro`, `udisksctl unmount -b /dev/loop0`, `udisksctl loop-delete -b /dev/loop0`
- `udisksctl power-off -b /dev/sdb`
- `sudo nmap -Pn -n -p- -A -T4 -vv 192.168.0.0/24` and then you can press `?` to print a runtime interaction help screen
- `echo 100/3 | bc -l`
- `echo integrity=\"sha384-"$(openssl dgst -sha384 -binary myfile.js | base64 -w0)"\"`
- `echo -e '\\n \\4 \\l\n' | tee /etc/issue`
- `minify -o index.min.html index.html`, `minify --type=html < index.html > index.min.html`
- `fluidsynth -in mysoundfont.sf2 mysong.mid`
- `ls -la /dev/ttyACM* /dev/ttyUSB*`, `sudo usermod -aG dialout "${USER:?}"`, `stty -F /dev/ttyUSB0 speed`, `stty -F /dev/ttyUSB0 115200 && socat - /dev/ttyUSB0,rawer`, `echo 'Hello, World!' > /dev/ttyUSB0`
- `minicom -D/dev/ttyS0 -b38400`
- `esptool image-info firmware.bin`
- `esptool -p/dev/ttyUSB0 flash-id`
- `esptool -p/dev/ttyUSB0 erase-flash`, `esptool -p/dev/ttyUSB0 write-flash 0x1000 bootloader_dio_40m.bin 0x8000 partitions.bin 0xe000 boot_app0.bin 0x10000 firmware.bin`, `esptool -p/dev/ttyUSB0 read-flash 0 ALL dump.bin`
- `mpremote`, `mpremote exec 'from machine import Pin; led = Pin(2, Pin.OUT); led.on()'`
- `weston -i0 --xwayland` (then see https://manpages.debian.org/stable/weston/weston-bindings.7.en.html)
- `weston -i0 --xwayland -- weston-terminal`
- `GTK_THEME=Adwaita:dark weston -i0 --xwayland --shell=kiosk -- firefox https://example.com/`
- `weston -i0 --xwayland -Bvnc --disable-transport-layer-security`
- `getent passwd myuser`, `getent group mygroup`, `getent passwd myuser | cut -d: -f6`, `getent passwd root | cut -d: -f7`
- `shellinaboxd --localhost-only -tp4200 -ushellinabox -gshellinabox --user-css='White on Black:+/etc/shellinabox/options-enabled/00_White On Black.css;Color Terminal:+/etc/shellinabox/options-enabled/01+Color Terminal.css' -s'/:AUTH:HOME:tmux new-session -As0'`
- `chordsketch myfile.cho`, `chordsketch fmt myfile.cho`, `chordsketch -fhtml myfile.cho -o myfile.html`
- `cmds_add=$(sed '/^\s*$/d;/^#/d' mycommands.txt | grep -Fxvf ~/.bash_history -) && echo "$cmds_add" | tee -a ~/.bash_history`
- `history -d-1`, `history -d-2`
- `exec {lockfd}>"$(dirname "$0")/.run.lock"; flock -n "$lockfd" || { echo "Another $0 instance is already running" >&2; exit 1; }`
- `compgen -G'/etc/*.conf'`
- `~/.vscode/extensions/myriad-dreamin.tinymist-0.15.12-linux-x64/out/tinymist preview --invert-colors='{"rest":"always","image":"never"}' --ignore-system-fonts --font-path=fonts --no-open --verbose main.typ` (serves on `127.0.0.1:23635`, add `--host=0.0.0.0:23635` to serve publicly)

```bash
install -Tvm600 <(echo 'ACTION=="add", SUBSYSTEM=="pci",' \
    'ATTR{vendor}=="0x1234", ATTR{device}=="0x5678", ATTR{remove}="1"') \
    /etc/udev/rules.d/90-disable-pci-example.rules
udevadm trigger -vcadd -spci -avendor=0x1234 -adevice=0x5678
install -Tvm600 <(echo 'ACTION=="add", SUBSYSTEM=="usb",' \
    'ATTR{idVendor}=="1a2b", ATTR{idProduct}=="3c4d", ATTR{remove}="1"') \
    /etc/udev/rules.d/90-disable-usb-example.rules
udevadm trigger -vcadd -susb -aidVendor=1a2b -aidProduct=3c4d

install -Tvm600 /dev/stdin /etc/udev/rules.d/10-eth-altnames.rules <<EOF
ACTION=="add", SUBSYSTEM=="net", ATTR{address}=="aa:bb:cc:00:00:00", \
    RUN+="/usr/bin/ip link property add dev \$name altname eth0"
ACTION=="add", SUBSYSTEM=="net", ATTR{address}=="aa:bb:cc:00:00:01", \
    RUN+="/usr/bin/ip link property add dev \$name altname eth1"
EOF
```

```bash
readonly user_id=1001 user_name=myuser

loginctl enable-linger "$user_name"
for i in {10..1}; do
    [ -e "/run/user/$user_id/systemd/private" ] && break
    echo "Waiting for systemd user session to initialize (max ${i}s)"
    sleep 1
done
[ -e "/run/user/$user_id/systemd/private" ] ||
    { echo 'Timeout waiting for systemd user session' >&2; exit 1; }
```

```bash
fallocate -vl1G myimage.img
/usr/sbin/mkfs.ext4 myimage.img

sudo mkdir -v /mnt/myimage
sudo mount -v myimage.img /mnt/myimage

sudo umount -v /mnt/myimage
sudo rmdir -v /mnt/myimage

sudo apt update && sudo apt install -y fuse2fs

mkdir ~/myimage
fuse2fs myimage.img ~/myimage

fusermount -u ~/myimage
```

```bash
gpg --full-gen-key

gpg --batch --gen-key <<'EOF'
Key-Type: EDDSA
Key-Curve: ed25519
Key-Usage: sign
Subkey-Type: ECDH
Subkey-Curve: cv25519
Subkey-Usage: encrypt
Passphrase: abc
Name-Real: mykey
Expire-Date: 0
%commit
EOF

gpg -k && gpg -K

gpg --passwd mykey

gpg -er mykey myfile.txt; gpg -do myfile.txt myfile.txt.gpg
date | gpg -aer mykey -o mymsg.txt.asc; gpg -d mymsg.txt.asc

gpg -ao mykey-pub.asc --export mykey; gpg -ao mykey-sec.asc --export-secret-key mykey
gpg --import mykey-pub.asc mykey-sec.asc

gpg --export-ownertrust > otrust.txt
rm ~/.gnupg/trustdb.gpg && gpg --import-ownertrust otrust.txt
gpg --edit-key 0123456789ABCDEF0123456789ABCDEF01234567 trust quit
echo '0123456789ABCDEF0123456789ABCDEF01234567:6:' | gpg --import-ownertrust

gpg --delete-secret-and-public-key mykey
```

```bash
# In case of swapfiles it's better to use "dd" to fill the file with actual zeros, rather than "fallocate", due to potential issues with older kernels
sudo dd if=/dev/zero of=/swapfile-additional bs=1M count=10240 status=progress
sudo chmod -v 600 /swapfile-additional
sudo mkswap /swapfile-additional

sudo swapon /swapfile-additional; sudo swapoff /swapfile-additional

echo '/swapfile-additional none swap sw 0 0' | sudo tee -a /etc/fstab
```

```bash
# Inspired by https://wiki.debian.org/DebianUnstable#Installation

sudo cp -Tv /etc/apt/sources.list{,.old-$(date -u +%Y-%m-%d-%H%M%S)}

sudo tee /etc/apt/sources.list <<'EOF'
deb http://deb.debian.org/debian/ unstable main non-free-firmware
deb-src http://deb.debian.org/debian/ unstable main non-free-firmware
EOF

sudo apt update && sudo apt full-upgrade
```

```bash
# Warning: this is just an example. You should never write plain passwords in commands
hash_pbkdf2=$({ echo mypassword; echo mypassword; } | grub-mkpasswd-pbkdf2)
hash_pbkdf2=$(echo "$hash_pbkdf2" | grep -o 'grub\.pbkdf2\..*')

sudo install -Tvm700 /dev/stdin /etc/grub.d/01_psw <<EOF
#!/bin/sh
exec tail -n+3 "\$0"
set superusers="root"
password_pbkdf2 root $hash_pbkdf2
EOF

sudo sed -Ei 's/^(\s+echo "menuentry .+ \$\{CLASS\} )(\\\$menuentry_id_option '\''gnulinux-simple-.+)$/\1--unrestricted \2/' /etc/grub.d/10_linux

sudo update-grub
```

```bash
while :; do # For X11
    ffmpeg -framerate 3 -f x11grab -i :0.0 \
        -c:v libx265 -crf 40 -preset slow -pix_fmt yuv420p \
        -vf 'scale=iw*2/3:ih*2/3' -t 60 \
        "screen-$(date -u +%Y-%m-%d-%H%M%S).mkv"
done

while :; do # For wlroots-based Wayland compositors
    timeout -p 60s wf-recorder -clibx265 -r3 -xyuv420p -pcrf=40 -ppreset=slow \
        -F'scale=trunc(iw*2/6)*2:trunc(ih*2/6)*2' -f"screen-$(date -u +%Y-%m-%d-%H%M%S).mkv"
done
```

```bash
waypipe -s/tmp/waypipe-client.sock client

ssh -R/tmp/waypipe-server.sock:/tmp/waypipe-client.sock myuser@192.168.0.123 '
    export XDG_RUNTIME_DIR="/tmp/runtime-${USER:?}"
    install -dvm700 "$XDG_RUNTIME_DIR"
    export LC_ALL=C.UTF-8 # Force UTF-8 to avoid encoding warnings from some tools (e.g. Perl)
    waypipe -ns/tmp/waypipe-server.sock --unlink-socket server -- foot'

# If you need to run an X11 app:
coproc XWL01 { Xwayland -decorate -noreset -displayfd 1 -byteswappedclients; }
read -ru"${XWL01[0]}" display
export DISPLAY=":$display"
xterm
```

```bash
rclone bisync -Mvn --create-empty-src-dirs \
    --compare=size,modtime,checksum --slow-hash-sync-only \
    --check-access --check-filename=README.md \
    --backup-dir1=./dir01-bak --backup-dir2=./dir02-bak \
    --suffix="$(date -u +-%Y-%m-%d-%H%M%S)" --suffix-keep-extension \
    --resync-mode=newer ./dir01 ./dir02
rclone bisync -Mvn --create-empty-src-dirs \
    --compare=size,modtime,checksum --slow-hash-sync-only \
    --check-access --check-filename=README.md \
    --backup-dir1=./dir01-bak --backup-dir2=./dir02-bak \
    --suffix="$(date -u +-%Y-%m-%d-%H%M%S)" --suffix-keep-extension \
    --track-renames --conflict-resolve=newer ./dir01 ./dir02
```

## Shell snippets for Docker

- `docker run -it --rm -u"$(id -u):$(id -g)" --log-driver=none -v.:/v -w/v docker.io/library/alpine:latest`
- `docker run -d --name=mydeb01 docker.io/library/debian:13 sleep infinity`, `docker exec -it mydeb01 bash`, `docker rm -f mydeb01`
- `docker ps -a --format {{.Names}}`
- `docker rm -fv mycontainer`
- `docker volume create myvol`, `docker run --rm -v myvol:/v docker.io/library/busybox:latest chown -v 1000:1000 /v`
- `docker run --rm -v myvol:/v --log-driver=none docker.io/library/busybox:latest tar -cvzC/v . > mybackup.tar.gz`
- `docker run --rm -v myvol:/v -i docker.io/library/busybox:latest tar -xvzC/v < mybackup.tar.gz`
- `docker create --name=tmp01 docker.io/library/busybox:latest`
  - `docker cp tmp01:/bin - | gzip -c > mybin.tar.gz`
  - `docker cp tmp01:/bin/sh - | tar -xv`
  - `docker rm -v tmp01`
- `docker run -d --name=mydind01 --privileged docker.io/library/docker:dind`
- `docker-compose down -v && docker-compose up -d --build && docker-compose logs -ft`
- `docker-compose exec mycontainer bash`

## Shell snippets for Podman

- `sudo XDG_RUNTIME_DIR=/run/user/1001 -iu myuser`
- `podman ps -apw2`
- `podman ps -qfname=mycontainer; echo $?`
- `podman unshare chown -v 1000:1000 mydir`
- `systemctl --user status podman-kube@$(systemd-escape ~/kube.yaml)`
- `journalctl --user -u podman-kube@$(systemd-escape ~/kube.yaml)`
- `ls -la ~/.local/share/containers/storage/volumes`
- `(IFS= read -rsp 'Password: ' && echo -e "{\"main\":\"$(echo -n "$REPLY" | base64 -w0)\"}") | podman secret create mypassword -`
- `echo -e "{\"main\":\"$(base64 -w0 mykey.pem)\"}" | podman secret create mykey -`
- `podman image ls -a`, `podman image prune -af`
- `podman system df`, `podman system prune -a --build --volumes --filter=until=2020-01-01`
- `podman save localhost/myimg:latest -o/tmp/myimg.tar && podman run -it --rm --log-driver=none -v/tmp/myimg.tar:/myimg.tar:ro docker.io/wagoodman/dive:latest docker-archive:///myimg.tar`
- `podman run --rm --log-driver=none ghcr.io/containers/podlet:latest -i podman run -l io.containers.autoupdate=registry --restart=always -p8080:80 docker.io/library/nginx:latest`
- `podman run --rm --device=/dev/ttyUSB0 --group-add=keep-groups docker.io/library/busybox:latest sh -ec 'date > /dev/ttyUSB0'`
- `podman run --rm -p8080:8080 -v.:/v docker.io/library/php:8 -S0.0.0.0:8080 -t/v`
- `podman run --rm -uroot -v.:/v ghcr.io/plantuml/plantuml:latest -tsvg /v`
- `podman run --rm --log-driver=none -uroot -v.:/v -w/v ghcr.io/koedame/chordsketch:latest myfile.cho`
- `podman run --rm --log-driver=none docker.io/library/httpd:2.4-alpine htpasswd -Bbn myuser changeme > data/.htpasswd`, `podman run --rm -p8000:8000 -v./data:/data -eOPTIONS='--append-only --log=-' docker.io/restic/rest-server:0.14.0`
- `podman run -it --rm --net=pasta:-I,tap0,--map-guest-addr,none,--outbound-if4,eth0,--outbound-if6,eth0 docker.io/library/alpine:latest`
- `podman run -it --rm --net=pasta:--map-host-loopback,169.254.1.3 docker.io/library/alpine:latest`
- `podman run -it --rm --add-host=foo:host-gateway docker.io/library/alpine:latest` (will fail with an error if Podman cannot determine the `host-gateway` address)
- `podman run -it --rm --net=pasta:-p/tmp/mycapture.pcap docker.io/library/alpine:latest`
- `podman run --pull=always -t --rm -v.:/v -w/v ghcr.io/typst/typst:latest compile --ignore-system-fonts --font-path=fonts main.{typ,pdf}`
- `podman run -it --rm -p8080:8080 -v.:/v:ro docker.io/library/caddy:latest caddy file-server -abl:8080 -r/v`

```bash
# Note: Podman network isolation is enabled by default starting with v6.0.0, so
# the "-oisolate=strict" option is required only for earlier versions. See
# https://github.com/podman-container-tools/podman/releases/tag/v6.0.0
podman network create mynet -oisolate=strict
podman run -it --rm --name=myctr01 --net=mynet --network-alias=myctr01.internal docker.io/library/alpine:latest
podman run -it --rm --name=myctr02 --net=mynet --network-alias=myctr02.internal docker.io/library/alpine:latest
```

```bash
podman build -tlocalhost/img-guifwd-util-01:latest - <<'EOF'
# syntax=docker/dockerfile:1

# Tested with docker.io/dmotte/guifwd:v2026.08.27.1523
FROM docker.io/dmotte/guifwd:latest

RUN <<'EOF2' /bin/bash -e
    apt-get update
    apt-get install -y curl git iproute2 iputils-ping jq nano procps socat tmux tree wget zip
    rm -rf /var/lib/apt/lists/*
EOF2
EOF

podman run -it --rm -eUSERNGO_{NAME=myuser,PSW=mypassword,{SUDOER,NOPASSWD}=true} localhost/img-guifwd-util-01:latest
```

```bash
podman run -it --rm docker.io/library/caddy:latest caddy hash-password

cat <<'EOF' >> Caddyfile
{
    admin off
}

:8080 {
    log
    basic_auth {
        user $2a$14$...
    }
    reverse_proxy 169.254.1.3:12345
}
EOF

podman run -it --rm --net=pasta:--map-host-loopback,169.254.1.3 -p8080:8080 -v./Caddyfile:/etc/caddy/Caddyfile:ro docker.io/library/caddy:latest
```

## Shell snippets for Kubernetes

- `kubectl get all -A`, `kubectl get pod -owide`, `kubectl get pod -w`
- `kubectl run mypod --image=docker.io/library/debian:13 sleep infinity`
- `kubectl exec -it mypod -- bash`
- `kubectl delete pod/mypod`
- `kubectl config current-context`, `kubectl config use-context mycontext`
- `kubectl --context mycontext -n mynamespace get pod`
- `kubectl port-forward pod/mypod '8080:80'`
- `kubectl get secret/mysecret -ojsonpath={.data.password} | base64 -d; echo`
- `kubectl cordon mynode`, `kubectl drain --ignore-daemonsets --delete-emptydir-data mynode`
- `kubectl rollout restart sts/mysts`
- `time kubectl api-resources --verbs=list -oname | xargs -n1 kubectl get -A -owide --show-kind --ignore-not-found`
- `helm repo add bitnami https://charts.bitnami.com/bitnami && helm repo update`
- `helm --kube-context mycontext -n mynamespace list`, `helm list -Aa`

```bash
kubectl apply -f- <<'EOF'
---
apiVersion: v1
kind: Pod
metadata:
  name: mypod
spec:
  containers:
    - name: main
      image: docker.io/library/debian:13
      args: [sleep, infinity]
      volumeMounts: [{ mountPath: /v, name: v, readOnly: true }]
  volumes:
    - name: v
      persistentVolumeClaim: { claimName: mypvc, readOnly: true }
EOF
```

## Git Bash (Windows)

- `export MSYS_NO_PATHCONV=1`, `python -c'import sys;print(sys.argv)' foo bar`
- `winpty rclone --config= ncdu .`
- `choco list`
- `choco install -y gsudo`, `echo -e '#!/bin/bash\nexec gsudo "$@"' > ~/bin/sudo` (to override native sudo in Windows 11)
- `sudo choco upgrade -y all`
- `sudo choco install -y winfsp rclone`, `rclone mount myremote: X: --volname='Volume label' --vfs-disk-space-total-size=2T`
- `MSYS=winsymlinks:nativestrict sudo ln -Tsv original.txt link.txt`
- `sudo -d mklink link.txt original.txt`, `sudo -d mklink //d dir-link dir-original`
- `[[ "$(uname)" = MINGW* ]]; echo $?`
- `MSYS_NO_PATHCONV=1 '/c/Program Files/VeraCrypt/VeraCrypt.exe' /q /v '\Device\Harddisk1\Partition1' /l X /m ro /m label='My label'`
- `'/c/Program Files/VeraCrypt/VeraCrypt.exe' //q //v '\Device\Harddisk1\Partition1' //l X //m ro //m label='My label'`
- `'/c/Program Files/VeraCrypt/VeraCrypt.exe' //q //d X`
- `create-shortcut ~/apps/myapp.exe ~/Desktop/myapp.lnk`
- `create-shortcut ~/apps/myapp.exe "$APPDATA/Microsoft/Windows/Start Menu/Programs/Startup/myapp.lnk"`, `sudo create-shortcut ~/apps/myapp.exe '/c/ProgramData/Microsoft/Windows/Start Menu/Programs/Startup/myapp.lnk'`
- `cp -vt "$APPDATA/Microsoft/Windows/Start Menu/Programs/Startup" '/c/ProgramData/Microsoft/Windows/Start Menu/Programs/My App.lnk'`
- `cygpath -w /d/mymusic/*.mp3 | xargs -rd\\n vlc`
- `msg \* MyMessage`, `date | msg \*`
- `reg add 'HKCU\Software\MyApp' //v MyValue //t REG_SZ //d MyData //f`, `sudo -d reg add 'HKLM\SOFTWARE\MyApp' //v MyValue //t REG_SZ //d MyData //f`
- `reg delete 'HKCU\Software\Microsoft\Windows\CurrentVersion\Run' //v MyApp //f`, `sudo -d reg delete 'HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run' //v MyApp //f`
- `sudo wsl --install --enable-wsl1 --no-distribution`, `sudo wsl --set-default-version 1`, `sudo wsl --install Debian`
- `nohup ping localhost > myoutput.txt & disown` (because there is no `setsid` in Git Bash)

## Termux

- `termux-info`
- `termux-open myimage.jpg`
- `termux-open-url https://example.com/`
- `termux-setup-storage`
- `ifconfig | sed -En '/^\s*inet 127\./d;s/^\s*inet ([0-9.]+).*/\1/p'`

## Python

- `os.chdir(os.path.dirname(os.path.realpath(__file__)))`

```python
from datetime import datetime as dt
from datetime import timezone as tz

def is_aware(d: dt) -> bool:
    '''
    Returns true if the datetime object `d` is timezone-aware, false otherwise.
    See https://docs.python.org/3/library/datetime.html#determining-if-an-object-is-aware-or-naive
    '''
    return d.tzinfo is not None and d.tzinfo.utcoffset(d) is not None

print(is_aware(dt(2000, 1, 1)),
      is_aware(dt(2000, 1, 1, tzinfo=tz.utc)))
```

```python
from collections import defaultdict

def nest() -> defaultdict:
    return defaultdict(nest)

data = nest()
data['Foo']['ID'] = 123
data['Foo']['Name'] = 'Foo'
data['Bar']['ID'] = 456
```

```python
from pprint import pformat

def pfmt(x: object) -> str:
    '''
    Like pprint.pformat but preserves the order of dict keys.
    Useful for strict deep comparison of objects
    '''
    return pformat(x, sort_dicts=False)
```

```python
def normlz_num(x: int | float) -> int | float:
    '''
    Normalize number type by converting whole-number floats to int
    '''
    return int(x) if isinstance(x, float) and x.is_integer() else x
```

```python
def xmlescape(x: str) -> str:
    x = x.replace('&', '&amp;')
    x = x.replace('<', '&lt;')
    x = x.replace('>', '&gt;')
    x = x.replace('"', '&quot;')
    x = x.replace("'", '&apos;')
    return x
```

## JavaScript

```javascript
function xmlescape(x) {
  return x
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
```

```javascript
function getCookie(name) {
  const value = document.cookie
    .split("; ")
    .find((c) => c.startsWith(name + "="));
  return value ? value.split("=")[1] : null;
}
```

```javascript
function formatSize(bytes, useBinary = true, decimals = 1) {
  if (!isFinite(bytes)) return "";

  if (bytes === 0) return "0 B";

  const sign = bytes < 0 ? "-" : "",
    absBytes = Math.abs(bytes);

  const k = useBinary ? 1024 : 1000,
    units = useBinary
      ? ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"]
      : ["B", "kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

  let i = Math.floor(Math.log(absBytes) / Math.log(k));
  if (i >= units.length) i = units.length - 1;

  const val = parseFloat((absBytes / k ** i).toFixed(decimals));

  return `${sign}${val} ${units[i]}`;
}
```

```javascript
function formatDuration(sec) {
  if (!isFinite(sec)) return "";

  const sign = sec < 0 ? "-" : "",
    absSec = Math.abs(sec);

  const h = Math.floor(absSec / 3600),
    m = Math.floor((absSec / 60) % 60),
    s = Math.floor(absSec % 60);

  return (
    sign +
    (h > 0 ? `${h}:` : "") +
    String(m).padStart(2, "0") +
    ":" +
    String(s).padStart(2, "0")
  );
}
```

```javascript
// We use Swedish locale to get a local ISO-style "YYYY-mm-dd HH:MM:SS"
console.log(new Date().toLocaleString("sv-SE"));
```

```javascript
/** Fisher-Yates (Knuth) shuffle algorithm */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
```

```javascript
// Inspired by https://stackoverflow.com/questions/521295/seeding-the-random-number-generator-in-javascript/47593316#47593316

/** Mulberry32 seeded PRNG */
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const getRand = mulberry32(Math.floor(Date.now() / 86_400_000));
for (let i = 0; i < 10; i++) console.log(getRand());
```

## Rust

```rust
fn escape_ascii(bytes: &[u8]) -> String {
    // Pre-allocate space for at least the length of the input bytes
    let mut result = String::with_capacity(bytes.len());

    result.extend(
        bytes
            .iter()
            .flat_map(|&b| std::ascii::escape_default(b))
            .map(|b| b as char),
    );

    result
}
```

## PHP

```php
function diemsg(string $msg, int $response_code = 500): never
{
    http_response_code($response_code);
    die($msg . PHP_EOL);
}
```

```php
function ensure_dir(string $path): bool
{
    return is_dir($path) || mkdir($path);
}
```

## Prometheus queries

- `abs(mymetric - mymetric offset 1m)`
- `(mymetric > 0.50) and on() (4*60+20 <= hour()*60+minute() <= 4*60+40)`
