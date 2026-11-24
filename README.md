When deploying the website, make sure to run: 

```npm run build
cd ..
./deploy.sh```

In WSL:

```ssh solelec 
sudo systemctl restart solelec```

If it complains, you can run: sudo systemctl status solelec to get some info 

`sudo journalctl -xeu`
