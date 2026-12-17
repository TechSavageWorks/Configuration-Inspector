
(function(root){
  'use strict';
  function sample(){
    var rows=[];
    function put(key,value){rows.push(encodeURIComponent(key)+'='+encodeURIComponent(String(value)));}
    function rec(index,values){Object.keys(values).forEach(function(k){put(k+'_'+index,values[k]);});}
    put('firewallName','BRANCH-FW01');put('firewallModel','TZ 470');put('firmwareVersion','7.1.2 (example)');
    put('serialNumber','EXAMPLE-0001');put('adminPassword','EXAMPLE-NOT-A-REAL-PASSWORD');put('ntpServer','time.example.net');
    put('syslogServer','10.20.10.25');put('snmpCommunity','EXAMPLE-COMMUNITY');
    var interfaces=[
      ['X0','LAN','10.20.10.1','255.255.255.0','','','Trusted network','Static'],
      ['X1','WAN','203.0.113.10','255.255.255.248','','','Primary internet','Static'],
      ['X2','DMZ','10.20.30.1','255.255.255.0','','','Public services','Static'],
      ['X3','LAN','','','','','Spare interface','Unassigned'],
      ['X0:V20','VOICE','10.20.20.1','255.255.255.0','20','0','Voice network','Static'],
      ['X0:V40','GUEST','10.20.40.1','255.255.255.0','40','0','Guest wireless','Static'],
      ['X0:V50','IOT','10.20.50.1','255.255.255.0','50','0','Cameras and devices','Static'],
      ['X0:V99','MGMT','10.20.99.1','255.255.255.0','99','0','Infrastructure management','Static']
    ];
    interfaces.forEach(function(x,i){rec(i,{ifaceIfNum:i,ifaceName:x[0],interfaceZone:x[1],ifaceIp:x[2],ifaceMask:x[3],ifaceVlanTag:x[4],ifaceVlanParent:x[5],ifaceComment:x[6],ifaceType:x[7],ifaceEnabled:i===3?0:1});});
    ['LAN','WAN','DMZ','VOICE','GUEST','IOT','MGMT','VPN'].forEach(function(x,i){rec(i,{zoneName:x,zoneType:i===1?'Untrusted':'Custom',zoneGavEnabled:i!==1?1:0,zoneIpsEnabled:i!==1?1:0,zoneCfsEnabled:x==='GUEST'?1:0});});
    var objects=[
      ['LAN Subnet','4','10.20.10.0','255.255.255.0','LAN'],['Voice Subnet','4','10.20.20.0','255.255.255.0','VOICE'],
      ['DMZ Subnet','4','10.20.30.0','255.255.255.0','DMZ'],['Guest Subnet','4','10.20.40.0','255.255.255.0','GUEST'],
      ['IoT Subnet','4','10.20.50.0','255.255.255.0','IOT'],['Management Subnet','4','10.20.99.0','255.255.255.0','MGMT'],
      ['DC01','1','10.20.10.10','255.255.255.255','LAN'],['DC02','1','10.20.10.11','255.255.255.255','LAN'],
      ['File Server','1','10.20.10.20','255.255.255.255','LAN'],['Monitoring','1','10.20.10.25','255.255.255.255','LAN'],
      ['Web Server','1','10.20.30.10','255.255.255.255','DMZ'],['Mail Relay','1','10.20.30.20','255.255.255.255','DMZ'],
      ['Branch Network','4','10.30.0.0','255.255.0.0','VPN'],['HQ Network','4','10.10.0.0','255.255.0.0','VPN'],
      ['WAN Primary IP','1','203.0.113.10','255.255.255.255','WAN'],['Public Web IP','1','203.0.113.11','255.255.255.255','WAN'],
      ['Phone Pool','2','10.20.20.50','10.20.20.199','VOICE'],['Printers','2','10.20.10.100','10.20.10.120','LAN'],
      ['Domain Controllers','8','0.0.0.0','0.0.0.0','LAN'],['Internal Networks','8','0.0.0.0','0.0.0.0','LAN']
    ];
    objects.forEach(function(x,i){rec(i,{addrObjId:x[0],addrObjType:x[1],addrObjIp1:x[2],addrObjIp2:x[3],addrObjZone:x[4]});});
    put('addrObjGroupMember_18_0','DC01');put('addrObjGroupMember_18_1','DC02');
    put('addrObjGroupMember_19_0','LAN Subnet');put('addrObjGroupMember_19_1','Voice Subnet');put('addrObjGroupMember_19_2','Management Subnet');
    [['HTTPS','6','443','443'],['HTTP','6','80','80'],['DNS','17','53','53'],['RDP','6','3389','3389'],['SSH','6','22','22'],['NTP','17','123','123'],['SIP','17','5060','5061'],['RTP','17','10000','20000']].forEach(function(x,i){rec(i,{svcObjId:x[0],svcObjType:1,svcObjIpType:x[1],svcObjPort1:x[2],svcObjPort2:x[3]});});
    var rules=[
      ['LAN','WAN','LAN Subnet','','HTTPS','Business internet',2,1],
      ['LAN','WAN','LAN Subnet','','HTTP','Web browsing',2,1],
      ['GUEST','WAN','Guest Subnet','','HTTPS','Guest internet',2,1],
      ['GUEST','LAN','Guest Subnet','Internal Networks','','Guest isolation',1,1],
      ['VOICE','WAN','Voice Subnet','','SIP','Voice signaling',2,1],
      ['VOICE','WAN','Voice Subnet','','RTP','Voice media',2,1],
      ['WAN','DMZ','','Web Server','HTTPS','Published website',2,1],
      ['MGMT','LAN','Management Subnet','LAN Subnet','SSH','Management access',2,1],
      ['LAN','VPN','LAN Subnet','HQ Network','','Headquarters access',2,1],
      ['IOT','LAN','IoT Subnet','DC01','DNS','Device DNS',2,1],
      ['LAN','DMZ','LAN Subnet','Web Server','RDP','Temporary maintenance',2,0],
      ['LAN','WAN','','','','Legacy internet access',2,0]
    ];
    rules.forEach(function(x,i){rec(i,{policySrcZone:x[0],policyDstZone:x[1],policySrcNet:x[2],policyDstNet:x[3],policyDstSvc:x[4],policyComment:x[5],policyAction:x[6],policyEnabled:x[7],policyPriority:i+1});});
    [
      ['LAN Subnet','','','WAN Primary IP','','','0','1','Outbound LAN'],
      ['Guest Subnet','','','WAN Primary IP','','','5','1','Outbound guest'],
      ['Voice Subnet','','','WAN Primary IP','','','4','1','Outbound voice'],
      ['','Public Web IP','HTTPS','','Web Server','','1','2','Inbound website']
    ].forEach(function(x,i){rec(i,{natPolicyOrigSrc:x[0],natPolicyOrigDst:x[1],natPolicyOrigSvc:x[2],natPolicyTransSrc:x[3],natPolicyTransDst:x[4],natPolicyTransSvc:x[5],natPolicySrcIface:x[6],natPolicyDstIface:x[7],natPolicyComment:x[8],natPolicyEnabled:1});});
    [['Default route','Any','0.0.0.0/0','203.0.113.9','1','10'],['HQ route','Any','HQ Network','10.20.10.254','0','20'],['Branch route','Any','Branch Network','10.20.10.254','0','20'],['Backup management','Any','10.40.99.0/24','10.20.99.254','7','30']].forEach(function(x,i){rec(i,{routePolicyName:x[0],routePolicySrc:x[1],routePolicyDst:x[2],routePolicyGw:x[3],routePolicyIface:x[4],routePolicyMetric:x[5],routePolicyEnabled:1});});
    rec(0,{vpnPolicyName:'Headquarters IPsec',vpnPolicyGateway:'198.51.100.20',vpnPolicyLocalNetwork:'LAN Subnet',vpnPolicyRemoteNetwork:'HQ Network',vpnPolicyEnabled:1,vpnPolicySharedSecret:'EXAMPLE-ONLY'});
    rec(1,{vpnPolicyName:'Branch IPsec',vpnPolicyGateway:'198.51.100.30',vpnPolicyLocalNetwork:'LAN Subnet',vpnPolicyRemoteNetwork:'Branch Network',vpnPolicyEnabled:0});
    put('sslVpnEnabled',1);put('sslVpnPort',4433);
    rec(0,{dhcpName:'LAN address pool',dhcpStart:'10.20.10.50',dhcpEnd:'10.20.10.199',dhcpGateway:'10.20.10.1',dhcpDns1:'10.20.10.10',dhcpDns2:'10.20.10.11',dhcpEnabled:1});
    rec(1,{dhcpName:'Guest address pool',dhcpStart:'10.20.40.50',dhcpEnd:'10.20.40.240',dhcpGateway:'10.20.40.1',dhcpDns1:'1.1.1.1',dhcpEnabled:1});
    put('dnsPrimaryServer','10.20.10.10');put('dnsSecondaryServer','10.20.10.11');
    put('gavEnabled',1);put('ipsEnabled',1);put('cfsEnabled',1);put('appControlEnabled',1);put('captureEnabled',1);put('dpiSslEnabled',0);put('geoipEnabled',1);
    rec(0,{userName:'example-admin',userGroup:'SonicWall Administrators',userPasswordHash:'EXAMPLE-NOT-A-REAL-HASH'});
    put('ldapServer','10.20.10.10');put('ldapBindPassword','EXAMPLE-ONLY');
    rec(0,{certName:'Example management certificate',certSubject:'CN=branch-fw01.example.net',certExpiry:'2027-12-31'});
    put('exampleUnmappedFeature','Preserved in Other settings');
    return rows.join('&');
  }
  root.SWDemo={sample:sample};
  if(typeof module==='object'&&module.exports)module.exports=root.SWDemo;
})(typeof globalThis!=='undefined'?globalThis:this);

