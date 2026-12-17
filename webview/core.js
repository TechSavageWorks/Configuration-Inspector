window.SW_OFFLINE=true;
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.SWCore = api; root.SWCoreFactory = factory.toString(); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var VERSION = '4.0.1';
  var importers=null;
  function registerImporters(value){importers=value;}
  var MAX_CHARS = 36 * 1024 * 1024;
  var MAX_FIELDS = 250000;
  var CATEGORIES = [
    {id:'interfaces', label:'Interfaces', icon:'ports', description:'Physical interfaces, VLANs, IP settings, and assignments.'},
    {id:'vlans', label:'VLANs', icon:'layers', description:'VLAN networks, tagged and untagged ports, voice settings, and routed interfaces.'},
    {id:'switching', label:'Switching', icon:'ports', description:'Link aggregation, spanning tree, stacks, PoE, discovery, and port mirroring.'},
    {id:'links', label:'Interface groups', icon:'link', description:'Logical interface groupings, including virtual wire pairs, bridges, hardware/software switches, link aggregation, and redundant interfaces.'},
    {id:'zones', label:'Zones', icon:'layers', description:'Zone definitions and configured security settings.'},
    {id:'sdwan', label:'SD-WAN', icon:'network', description:'Member links, configured gateways, health checks, SLA thresholds, and traffic selection.'},
    {id:'policies', label:'Access rules', icon:'shield', description:'Configured access policies, actions, and source/destination matches.'},
    {id:'nat', label:'NAT policies', icon:'shuffle', description:'Original and translated addresses, services, and interfaces.'},
    {id:'addresses', label:'Address objects', icon:'box', description:'Hosts, networks, ranges, FQDNs, and address group fields.'},
    {id:'services', label:'Service objects', icon:'grid', description:'Protocols, port ranges, and service group fields.'},
    {id:'routes', label:'Routing', icon:'route', description:'Static routes, routing policy fields, and dynamic routing settings.'},
    {id:'vpn', label:'VPN', icon:'link', description:'IPsec, IKE, SSL VPN, and remote access configuration.'},
    {id:'network', label:'Network services', icon:'network', description:'DNS servers, DHCP pools and reservations, relays, and other network settings.'},
    {id:'security', label:'Security profiles', icon:'lock', description:'IPS, antivirus, application control, filtering, and inspection fields.'},
    {id:'identities', label:'Users & administrators', icon:'users', description:'Individual user and administrator accounts.'},
    {id:'certificates', label:'Certificates', icon:'file', description:'Certificate-related settings and associated fields.'},
    {id:'system', label:'System & management', icon:'settings', description:'Device identity, administration, logging, SNMP, and time settings.'},
    {id:'other', label:'Other settings', icon:'more', description:'Fields without a recognized category. Original values are retained.'}
  ];
  function canon(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g,''); }
  function secretKey(s) {
    if(/(?:sonicPoint|ssonicPoint|sonicWave).*(?:WepKey[1-4]|WepKeyVa[1-4]|WpaPsk|MeshPsk)(?:_\d+){0,2}$|^(?:registrationCode|local_registerCode|upgradeKey)(?:_\d+){0,2}$|extSwInstance(?:AuthCode|RegCode)(?:_\d+){0,2}$/i.test(String(s)))return true;
    return /authorization|(?:^|[\/_.-])(?:set.?cookie|cookie)(?:$|[\/_.-])|phash|master.?key|key.?string|authentication.?key|message.?digest.?key|crypt(?:pass|totp)|totp.*(?:key|scratch)|(?:^|[\/_-])psk(?:$|[\/_-])|password|passwd|passphrase|passkey|(?:^|[_-])pass(?:$|[_-])|(?:admin|user|usr|login|bind)pass(?:$|[_-])|secr|pwd|pre.?shared|shared.?key|private.?key|(?:auth|api|access|refresh|session|bearer|csrf).*token|(?:auth|api).*key|auth(?:text|data|string)|(?:cert|certificate).*(?:data|pem|blob|content)|(?:radius|snmp).*(?:community|authkey|privkey|keystring)|ipsec.*(?:espkey|ahkey|psk|keystring)|ipsecKey(?:_\d+)?$|community(?:string)?|encrypted.*(?:cred|key)|credential/i.test(String(s));
  }
  // Explicit SonicOS feature names. A match ends at the feature name or at a
  // camel-case/number/underscore boundary, rather than consuming arbitrary
  // words that happen to begin with short fragments such as "short" or "sw".
  var SETTING_GROUPS = [
    ['system','system','Device & administration',['shortProdName','hardwareId','firewallDnsName','firewallId'],'Device identity and administration settings.'],
    ['system','firmware-settings','Firmware & updates',['currentFirmwareVers','oldFirmwareVers','partition1FwVersion','partition2FwVersion','fwAutoUpdate','fwAutoDownload'],'Saved firmware versions and update settings.'],
    ['system','licensing','Licensing & registration',['ssleLicense','s1AvLicense','kavEnforcedLicenseCount','registrationCode','local_registerCode','upgradeKey'],'License counts, expiration fields, and device registration settings.'],
    ['system','management-api','SonicOS API',['sonicOsApi_'],'Settings for access to the SonicOS management API.'],
    ['system','management-cli','Command-line access',['cli_'],'Command-line access, display, and export settings.'],
    ['system','central-management','Central management',['globalMgt','gms','sgms','zeroTouch','ztServerIPUseMode','paramGmsMode'],'Central management servers and provisioning settings.'],
    ['system','ha','High availability',['ha','enableHA','enableSync','enableActiveUtm','enablePreemptMode','disableHaMgmtHb','hasHAPort','nativeBridgeHaModeEnable'],'High-availability and failover configuration.'],
    ['system','ha-vrrp','High availability / virtual addresses',['svrrp','enableSvrrp','enableSwSvrrpIfCtrl'],'Configured high-availability nodes, monitored interfaces, and virtual addresses.'],
    ['system','backup','Configuration backups',['remote_backup_','remote_bkup_','remoteBkup','cloudBkup','rbkup'],'Saved backup destinations, contents, and schedules.'],
    ['system','packet-monitor','Packet monitoring',['pktCap','pktMon','pktCaptureFilter'],'Packet capture, tracing, and mirror settings.'],
    ['system','diagnostics','Diagnostics & troubleshooting',['tsr_','tsr','wd_','wdTask','wdRestart','wdNoPkt','wdReportHang','wdCpuMonitor','watchdogOn','healthChk','healthchkEmailAddr'],'Diagnostic report, watchdog, and troubleshooting settings.'],
    ['system','flow-reporting','Traffic reporting',['swFlow','gfsswFlow','afsswFlow','intswFlow','vizServer','vizEnable','vizUser','vizPass','vizUse','vizSrc','appReport','appGeoIpReport','appThreatReport','appAppsReport','appUrlReport','appUserReport','appIpReport','appViz','flowsTo','flowReporting'],'Configured traffic flow collection and reporting destinations.'],
    ['system','syslog-destination','Additional syslog destination',['auxSyslog'],'Additional syslog server destination and formatting settings.'],
    ['system','email-alerts','Email alerts',['emailServerAddr','emailTo','emailFrom','emailSmtpPort','emailPopServerAddr','emailPopBeforeSmtp','emailUser','emailPwd','mailAuth'],'Mail delivery and alert settings.'],
    ['system','administration','Administration & access',['multipleAdmin','allowMgmtTraffic','allowHttpMgmt','sgmsLoginOverrideAdmin'],'Management access and administrator session settings.'],
    ['routes','ospfv3-settings','OSPFv3 settings',['ZOspf3','swZOspf3'],'Saved OSPFv3 protocol settings. This is protocol configuration, not an individual forwarding route.'],
    ['routes','ospf-settings','OSPF settings',['ZOspf','swZOspf'],'Saved OSPF protocol settings. This is protocol configuration, not an individual forwarding route.'],
    ['routes','ripng-settings','RIPng settings',['ZRipng','swZRipng'],'Saved RIPng protocol settings. This is protocol configuration, not an individual forwarding route.'],
    ['routes','rip-settings','RIP settings',['swRip','ZRip','swZRip'],'Saved RIP protocol settings. This is protocol configuration, not an individual forwarding route.'],
    ['routes','routing-engine','Advanced routing',['zebos','Zebos','RaDefRtPbrMetric','swIsIfArsRdy','useAdvancedRouting','useBGP'],'Advanced routing engine and route selection settings.'],
    ['switching','switch-port-access','Switch port authentication',['pnac'],'Per-port network access authentication settings for managed switches.'],
    ['switching','managed-switch','Managed switches',['extSwInstance','extSwInst','extSnwlSw','extSwPnac','extSwClearPortDisable','SnwlSwitchSetupRequired'],'Managed switch identity, uplinks, management, and hardware settings.'],
    ['switching','switch-network','Managed switch networks',['extSwNtw'],'Managed switch IP addressing, subnet masks, and DNS settings.'],
    ['switching','switch-spanning-tree','Spanning tree',['if_l2cfg_stp_','rstp_'],'Spanning-tree interface settings. Exported values are configuration, without current port state.'],
    ['switching','switch-mirror','Port mirroring',['if_l2cfg_mirror_','snwlMirror'],'Port mirror source, destination, and session settings.'],
    ['switching','switch-qos','Switch quality of service',['if_l2cfg_qos_','qosswitch','qosswitchenable','qosCoSswitch','qosDscp','qosdscpswitch','qosL2Class'],'Switch queues, class priorities, and quality-of-service mappings.'],
    ['switching','switch-vlan','Switch VLAN settings',['if_l2cfg_vlan_','if_l2cfg_trunk_','voiceVlan','voiceVlanswitchId'],'VLAN membership, trunk, and voice VLAN settings.'],
    ['switching','switch-aggregation','Link aggregation',['if_l2cfg_lag_','linkAggr','wmLinkAggr','LacpBpduHigherPriEn'],'Configured link aggregation and LACP settings.'],
    ['switching','switch-port-settings','Switch port settings',['if_l2cfg_rate_','if_l2cfg_sec_','if_l2cfg_l2d_','snwlMacAging'],'Port rate, Layer 2 security, discovery, and MAC aging settings.'],
    ['switching','discovery','Neighbor discovery',['lldp'],'LLDP neighbor discovery profiles and advertised settings.'],
    ['network','wireless-profile-n','SonicPoint N wireless profiles',['sonicPointN','ssonicPointN'],'Saved SonicPoint N radio, SSID, authentication, and management profile settings.'],
    ['network','wireless-profile','SonicPoint wireless profiles',['sonicPoint','ssonicPoint'],'Saved SonicPoint radio, SSID, authentication, and management profile settings.'],
    ['network','wireless-wave','SonicWave wireless settings',['sonicWave','ssonicWave'],'SonicWave provisioning, radio, roaming, and wireless feature settings.'],
    ['network','wireless-settings','Wireless settings',['wlan','wirelessController','rfm','wpaOnlyAuthMode','spgMgmtEnforce','spN1','spW2','autoPowerEnable','autoChannel24GMode','autoChannel5GMode','rrmEnable','staQuality','radioQuality','AutoChanEnable','enableWlanBroadcast','enableWlanBonjour'],'Wireless network and radio management settings.'],
    ['network','pppoe-session','PPPoE session settings',['if_pppoe_session_'],'PPPoE session fields retained in the export. These fields do not establish current connectivity.'],
    ['network','pppoe-settings','PPPoE settings',['pppoe6_','pppoe_','pppoeWanMtu'],'Configured PPPoE connection and keepalive settings.'],
    ['network','ethernet-settings','Ethernet settings',['eth_','ex_eth_'],'Ethernet MTU, MAC, bandwidth, multicast, and packet handling settings.'],
    ['network','bridge-settings','Bridge & port grouping',['bridged_iface_','bridge_bypass_','nativebridge_','portShield','portGrouping','portShutdown','redundantPort'],'Bridge behavior, port grouping, and redundant interface settings.'],
    ['network','dhcp-settings','DHCP service settings',['enableDHCP','isNakWrongNetwork','centralDhcpIp','useInternalDhcps','enableDhcps6'],'Global DHCP service and central server settings.'],
    ['network','dns','DNS settings',['v6dns_','v6DnsServer','enforceDnsProxy_enable','enableDNSProxy'],'IPv6 DNS servers and DNS proxy enforcement settings.'],
    ['network','dns-cache','DNS cache & FQDN settings',['static_cache_','fqdnOffset','fqdnMinAllowedTTL','fqdnMaxRetryThreshold','refreshFqdnSubDomains','defFqdnAOStopQuery'],'Saved DNS cache entries and FQDN lookup settings.'],
    ['network','iphelper','IP helper applications',['iph'],'IP helper forwarding applications, protocols, and ports.'],
    ['network','bandwidth','Bandwidth management',['bwObj','bwm_','ibwm_','globalBwm','dfltTrafficBW'],'Bandwidth objects and global bandwidth management settings.'],
    ['network','wan-failover','WAN failover & load balancing',['wlb_','irg_','irgmem_','OutboundLbMethod','RatioLbSrcDstIpAddr','primary_wan_if','primary_dial_if'],'WAN member groups, load balancing, and link probes.'],
    ['network','network-monitor','Network probes',['NMobj','NMObj','NMdst','NMgw','NMlocal','NMiface','NMip','NMprobe','NMreply','NMmissed','NMsuccessful','NMall','NMrst','NMcmt','NMsdwan','NMsdwangroupname','NMHoldDownTime','netMonPolicy'],'Network monitoring objects, probe targets, timeouts, and thresholds.'],
    ['network','voip-settings','Voice & SIP settings',['sip','h323','voipEndpointPublic','rasGkMulticast','rasEnforceGkrcs'],'SIP, H.323, and voice application handling settings.'],
    ['identities','switch-radius','Managed switch RADIUS',['snwlRadius'],'Managed switch RADIUS server and authentication settings.'],
    ['identities','switch-account','Managed switch accounts',['extSwUserAccount','extSwUserAcc'],'User account and privilege settings for managed switches.'],
    ['identities','switch-snmp-users','Managed switch SNMP users',['snwlSnmpUser','snwlSnmpSwitch'],'Managed switch SNMP identity and security settings.'],
    ['identities','external-groups','External group import',['extGroup','externalGroup'],'External user group download sources and import settings.'],
    ['identities','single-sign-on','Single sign-on agents',['ciaAuth','autoLogn','autoRedirectToAuth','autoAppendSuffixName','partAuth'],'Single sign-on agent, partition, and automatic login settings.'],
    ['identities','tacacs','TACACS authentication',['Tacacs_','tacacs','TacAcct_','tacAcct'],'TACACS authentication and accounting settings.'],
    ['identities','radius-accounting','RADIUS accounting',['radAcct'],'RADIUS accounting retry, timeout, and roaming settings.'],
    ['identities','access-control','Network access control',['nac'],'Network access control attributes and client access settings.'],
    ['system','schedules','Schedules',['schedObj','sched_'],'Recurring or date-based schedule objects and their original time fields.'],
    ['security','intrusion-filter','Intrusion detection filters',['extIds'],'Source, destination, service, and interface filters for intrusion detection.'],
    ['security','ip-spoofing','IP spoofing protection',['macIpSpoof','macIpv6Spoof','ipSpoofChecking'],'IP/MAC spoofing checks, enforcement, and ARP handling settings.'],
    ['security','flood-protection','Flood & denial-of-service protection',['synFlood','synBList','dosBList','dosBl','icmpFlood','udpFlood','cpFlood','aggressiveFloodDetectEnable','sockstressProtection'],'Flood protection thresholds, block periods, and exception settings.'],
    ['security','antivirus-settings','Antivirus settings',['avEncryptKey','avEnable','avEnforcedLicenseCount','avLowRiskAlertTimestamp','avMediumRiskAlertTimestamp','avHighRiskAlertTimestamp','avDisable','avListMode','avExclusion','asExclude','asEnable','asExclusion','asSendClientAlert','asSuppressSMTPResponse','asGlobalInfo','asPrevent','asDetect','asLRT','asBlockMsg'],'Antivirus scanning, enforcement, and exclusion settings.'],
    ['security','email-security','Email security',['asp','rbl','selAct','selEmailColoDown','selJunkBoxDown','hostedCassEnable'],'Email scanning, reputation lists, and spam handling settings.'],
    ['security','packet-validation','Packet validation',['switchShield','strictTcpStateful','tcpChecksumValidation','tcpHeaderFixup','tcpStrictUrgent','tcpNonStrictSynCheck','tcpSynWithDataCheck','EnforceIPChkV','EnforceUDPChkV','EnforceICMPChkV','ipv6ExtHdr'],'Packet validation and protocol anomaly checks. Numeric values retain their exported meaning.'],
    ['security','tls-settings','TLS security settings',['cipherControlTLS','allowTLSAbove','enTLSCompat','enDDisableTLS11'],'TLS cipher and version control settings.'],
    ['vpn','netextender-settings','NetExtender settings',['NeAutoupdate','NeExitAfterDisconnect','NeUninstallAfterExit','NeCreateProfile','NeInterCommu','NeCacheUsernamePassword','NeTunnelAllMode','AutoLaunchNetExtender','DownloadSSLVPNUrl','customNxVersion'],'Remote access client behavior and download settings.'],
    ['vpn','ipsec-global','IPsec global settings',['preserveIkePorts','AcceptReservedIDType','DeleteNoResponseSA','TrustBuildInCAForIKE','CompWithAndroidEnable','DisableVpnMgmtRules','IdleVpnDeadPeerDetect','IdleVpnDpdInterval','NatTraversalEnable','xauthUseRadiusMsChap'],'Global IPsec peer detection, NAT traversal, and compatibility settings.'],
    ['system','configuration-history','Configuration history',['lastImported','lastModified','lastFwChangeTime','lastChangeDetected'],'Exported configuration change and import metadata.'],
    ['system','ui-preferences','Display preferences',['gui','showClassicViewPages','showOldSettings','showFwNameInGui','showPortShieldIfaces','showDashboardIPReport'],'Saved web interface display preferences.'],
    ['identities','password-policy','Password policy',['passwordUniqueNum','passwordNonUpdtPeriod','passwordUpdtPeriod','passwordComplexity','pwdLowerCaseNum','pwdUpperCaseNum','pwdDigitalNum','pwdSymbolicNum','minPasswordLength','applyPwdConstraints','enablePwdModifyEnforceDiff'],'Password length, complexity, and update constraints. These are policy settings.'],
    ['identities','guest-access','Guest access',['guestProfile','guestRedirectDelayEnable','guestLoginStatusPage','wgsSocial'],'Guest account profiles, login behavior, and social authentication settings.'],
    ['network','wan-optimization','WAN optimization',['bandOpt'],'TCP acceleration, caching, and WAN optimization groups.'],
    ['network','wwan-settings','Cellular WAN',['wwan'],'Cellular WAN provider, APN, and connection settings.'],
    ['network','modem-settings','Dial-up & modem settings',['modem_','dialup_','dialupProfileInUse','DialupShowStatus','dialMaxPPPFailures','dialbackPassword','speakerSettings','lcpEcho','padiEndTag','ipncp_'],'Dial-up connection profiles and modem behavior.'],
    ['network','ipv6-neighbors','IPv6 neighbor & router discovery',['ndp','prefixValidLifeTime','prefixPrefLifeTime','currHopLimit','rtrLifeTime','queryTime','queryResponseTime','otherQueryPresTime','ngbrTimeout','enableDad','enableNgbrProxy','enableRtrRedirect','enableNgbrLogging','enableRouterPriority'],'IPv6 neighbor discovery and router advertisement settings.'],
    ['network','multicast','Multicast settings',['igmp','mcast','mcp','mcRt','enableMcast','enableMldv2','enableMulticastFiltering'],'Multicast discovery, proxy, and forwarding settings.'],
    ['network','dhcp-relay-settings','DHCP relay settings',['dhcpr'],'Exported DHCP relay, server, and forwarded addressing settings.'],
    ['network','path-performance','Path performance classes',['perfClass'],'Configured latency, jitter, and loss thresholds for traffic selection.'],
    ['vpn','l2tp-server','L2TP server settings',['l2tps'],'L2TP client address pools, DNS, authentication, and keepalive settings.'],
    ['vpn','ssl-vpn-server','SSL VPN server settings',['sslvpns'],'SSL VPN client address pools, DNS, WINS, and session settings.'],
    ['vpn','dynamic-ipsec','Dynamic IPsec client settings',['ikev2DynClient','ipsecpeer'],'Exported IPsec peer and IKEv2 dynamic client settings.'],
    ['certificates','certificate-filtering','Certificate filtering',['certblock'],'Saved certificate filtering actions and match types.'],
    ['certificates','certificate-validation','Certificate validation',['EnableOcspCheck','OcspResponderUrl','ClntCertIssuer','EnableClntCertOcspCheck','ClntCertOcspResponderUrl','OcspScheduleCheck','EnableCertExpireAlert','selfsignCommonName','CaUrl','challengePasswd'],'Certificate issuer, OCSP responder, expiration alerts, and validation settings.']
  ];
  function featurePrefix(base,prefix) {
    if(String(base).slice(0,prefix.length).toLowerCase()!==prefix.toLowerCase())return false;
    if(base.length===prefix.length||/[_-]$/.test(prefix)||/^(?:prefs_dh(?:dyn|stat|fix)|sslvpns|l2tps|dhcpr|ipsecpeer)$/.test(prefix))return true;
    return /[A-Z0-9_-]/.test(base.charAt(prefix.length));
  }
  function settingGroup(base) {
    for(var i=0;i<SETTING_GROUPS.length;i++)if(SETTING_GROUPS[i][3].some(function(p){return featurePrefix(base,p);}))return SETTING_GROUPS[i];
    return null;
  }
  function friendlyFieldName(value) {
    return String(value||'').replace(/_/g,' ').replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/([A-Z])([A-Z][a-z])/g,'$1 $2').replace(/\s+/g,' ').trim();
  }
  function settingsSummary(r,f,nf) {
    var spec=SETTING_GROUPS.find(function(g){return g[0]===r.category&&g[1]===r.family;}),title=spec?spec[2]:'',name;
    if(!title||r.category==='network'&&r.family==='dns')return null;
    name=nf(['extSwInstanceSwitchName','schedObjId','sonicPointObjId','sonicPointNObjId','bwObjId','nacAttrName','NMobjId','NMObjId'],title+(r.index==='global'?'':' #'+r.index));
    var v={name:name,topic:title,family:title,recognized:'Yes',fields:String(r.fields.length),status:'Not specified',comment:'',explanation:spec[4],settingNames:Array.from(new Set(r.fields.map(function(e){return friendlyFieldName(e.base);}))).join(', ')};
    // Only explicit field aliases are surfaced. No enum is
    // decoded from an attractive-looking numeric value or from a value type.
    v.deviceName=nf(['firewallName','deviceName','sysName','systemName','hostName','hostname','extSwInstanceSwitchName'],'');
    v.model=nf(['firewallModel','deviceModel','productName','shortProdName','model','extSwInstanceModel'],'');
    v.productName=nf(['productName','shortProdName'],'');
    v.firmware=nf(['firmwareVersion','romVersion','firmware','sysVersion','version','buildNum','currentFirmwareVers'],'');
    v.serial=nf(['serialNumber','serial','deviceSerialNumber','extSwInstanceSerialNum'],'');
    v.server=nf(['snwlRadiusServerIp','auxSyslogName','emailServerAddr'],'');
    v.port=nf(['auxSyslogPort','emailSmtpPort','NMprobePort'],'');
    v.interface=nf(['if_l2cfg_stp_ifnum','if_l2cfg_mirror_ifnum','if_l2cfg_qos_ifnum','if_l2cfg_vlan_ifnum','if_l2cfg_lag_ifnum','if_l2cfg_rate_ifnum','if_l2cfg_sec_ifnum','if_l2cfg_l2d_ifnum','swRipIfIndex','swZOspfIfnum','swZOspf3Ifnum','swZRipIfnum','swZRipngIfnum','NMiface'],'');
    v.managementIp=f('extSwInstanceIp');
    if(r.family==='switch-network'){v.ip=f('extSwNtwIP');v.mask=f('extSwNtwNetMask');v.dns=[f('extSwNtwDNS1IP'),f('extSwNtwDNS2IP')].filter(Boolean).join(', ');}
    v.routerId=nf(['ZOspfRouterId','ZOspf3RouterId'],'');v.area=nf(['ZOspfArea','ZOspf3Area'],'');
    if(r.category==='routes'){v.routeType=title;v.routingSetting='Yes';}
    if(r.family==='switch-account'){v.kind='User';v.name=nf(['extSwUserAccountUserName'],name);v.role=f(['extSwUserAccPrivilegeType']);}
    if(r.family==='schedules'){v.scheduleDays=f('schedObjDaysOfWeek');v.startTime=f('schedObjTimeBegin');v.endTime=f('schedObjTimeEnd');}
    if(r.family==='wan-failover'){
      v.primaryWAN=f('wlb_PriWanIf');v.secondaryWAN=f('wlb_SecWanIf');v.balanceMethod=f('wlb_WanConnModel');v.preempt=f('wlb_Preempt')===''?'':bool(f('wlb_Preempt'));v.probeInterval=f('wlb_RscInt');v.failureThreshold=f('wlb_RscLossThr');v.recoveryThreshold=f('wlb_RscRecvThr');v.primaryProbe=f('wlb_PriWanDefaultTarget');v.secondaryProbe=f('wlb_SecWanDefaultTarget');
    }
    var flags={'management-api':['sonicOsApi_enable'],'ha':['haEnabled','haEnable','enableHA'],'backup':['remote_backup_enable','cloudBkupEnable'],'switch-spanning-tree':['if_l2cfg_stp_enable','rstp_enable'],'switch-aggregation':['if_l2cfg_lag_enabled'],'dhcp-settings':['enableDHCP'],'iphelper':['iphOn'],'access-control':['nacEnable'],'antivirus-settings':['avEnable'],'ip-spoofing':['macIpSpoofEnabled']};
    if(flags[r.family])v.status=bool(f(flags[r.family]));
    return v;
  }
  function category(base) {
    var known=settingGroup(base);if(known)return known[0];
    var groups=[
      ['interfaces',['iface','interface','vlan']],['zones',['zone']],
      ['nat',['natPolicy','nat_','natRule','natOverrideMacAddr']],
      ['policies',['policy','accessRule','firewallRule','fwRule','perPolicyGeoIpBitmap']],
      ['addresses',['addrObj','addrGrp','addrGroup','addressObj','addressGroup','fqdnObj']],
      ['services',['svcObj','svcGrp','svcGroup','serviceObj','serviceGroup']],
      ['routes',['route','routing','rpol','staticRoute','ipRoute','rt_','ospf','rip','bgp','pbr','sdwan']],
      ['vpn',['vpn','ipsec','ike','sslVpn','netExtender','l2tp','wireguard']],
      ['network',['dhcp','dns','ipHelper','relay','prefs_dhdyn','prefs_dhstat','prefs_dhfix']],
      ['security',['gav','ips','idp','cfs','dpi','appControl','appRule','appFirewall','capture','geoip','botnet','antiSpy','antiVirus','security','contentFilter','sslControl','sslSpy','cfsp']],
      ['identities',['user','usr','localGroup','ldap','radius','sso','auth','groupObj']],
      ['certificates',['cert','caCert','pki']],
      ['system',['sys','system','device','firewallName','firewallModel','serial','firmware','romVersion','build','product','model','admin','log','login','logout','syslog','snmp','ntp','timeZone','smtp','hostName','https','httpMgmt','ssh','management','pref','prefs','version']]
    ];
    for(var i=0;i<groups.length;i++)if(groups[i][1].some(function(p){return featurePrefix(base,p);}))return groups[i][0];
    return 'other';
  }
  function family(base, cat) {
    var known=settingGroup(base);if(known)return known[1];
    if(cat==='network'&&/^prefs_dhdyn/i.test(base))return 'dhcppool';
    if(cat==='network'&&/^prefs_dh(?:stat|fix)/i.test(base))return 'dhcpreservation';
    var patterns = {
      addresses:/^(addrObjFqdn|addrObjV6|addrObjIpV6|addrObj|addrGrp|addrGroup|addressGroup|addressObj|fqdnObj)/i,
      services:/^(svcObj|svcGrp|svcGroup|serviceGroup|serviceObj)/i,
      routes:/^(routePolicy|routingPolicy|rpol|staticRoute|ipRoute|route|routing|rt|ospf|rip|bgp|pbr|sdwan)/i,
      vpn:/^(sslVpn|netExtender|vpnPolicy|vpn|ipsec|ike|l2tp|wireguard)/i,
      network:/^(dhcpServer|dhcpStatic|dhcpLease|dhcp|dns|ipHelper|relay)/i,
      security:/^(appControl|appRule|appFirewall|antiSpy|antiVirus|contentFilter|sslControl|securityPolicy|security|capture|geoip|botnet|cfsp|gav|ips|cfs|dpi)/i,
      identities:/^(localGroup|groupObj|userGroup|userObj|user|usr|ldap|radius|sso|auth)/i,
      certificates:/^(caCert|certificate|cert|pki)/i
    };
    if (patterns[cat]) { var m=base.match(patterns[cat]); if(m) return m[1].toLowerCase(); }
    if (cat==='interfaces') return /^vlan/i.test(base)?'vlan':'iface';
    if (cat==='zones') return 'zone';
    if (cat==='nat') return /V6$/i.test(base)?'natpolicyv6':'natpolicy';
    if (cat==='policies') return /V6$/i.test(base)?'policyv6':'policy';
    if (cat==='system') return 'system';
    var p=base.match(/^[a-z]+(?=[A-Z_])/);
    return (p?p[0]:base.split('_')[0]).toLowerCase() || 'other';
  }
  function splitKey(key) {
    var m=key.match(/^(.*?)_(\d+)(?:_(\d+))?$/);
    if(!m) m=key.match(/^(.*?)\[(\d+)\](?:\[(\d+)\])?$/);
    return m?{base:m[1],index:m[2],member:m[3] || ''}:{base:key,index:'global',member:''};
  }
  function field(rec, names, fallback) {
    if (typeof names==='string') names=[names];
    for(var i=0;i<names.length;i++){
      var target=canon(names[i]);
      for(var j=0;j<rec.fields.length;j++) if(canon(rec.fields[j].base)===target) return rec.fields[j].value;
    }
    return fallback===undefined?'':fallback;
  }
  function hasField(rec,names) { return field(rec,names,null)!==null; }
  function bool(s) {
    if(s===undefined || s===null || s==='') return 'Not specified';
    if(/^(?:1|true|yes|on|enabled|enable)$/i.test(String(s))) return 'Enabled';
    if(/^(?:0|false|no|off|disabled|disable)$/i.test(String(s))) return 'Disabled';
    return 'Value '+String(s);
  }
  function status(rec, prefix) {
    return bool(field(rec,[prefix+'Enabled',prefix+'Enable',prefix+'Status',prefix+'_enabled',prefix+'_enable','enabled','enable']));
  }
  function action(s) {
    var values={'0':'Deny','1':'Discard','2':'Allow','allow':'Allow','accept':'Allow','deny':'Deny','drop':'Discard','discard':'Discard','reject':'Reject'};
    return Object.prototype.hasOwnProperty.call(values,String(s).toLowerCase())?values[String(s).toLowerCase()]:(s===''?'Not specified':'Value '+s);
  }
  function ipv4(s) {
    if(!/^\d{1,3}(?:\.\d{1,3}){3}$/.test(String(s))) return null;
    var parts=String(s).split('.').map(Number);
    if(parts.some(function(x){return x<0 || x>255;})) return null;
    return parts.reduce(function(a,b){return (a*256+b)>>>0;},0);
  }
  function ipv6(value) {
    var parts=String(value).split('/'),ip=parts[0].split('%')[0];
    if(parts.length>2||(parts.length===2&&(!/^\d{1,3}$/.test(parts[1])||Number(parts[1])>128)))return false;
    if(!ip.includes(':'))return false;
    if(ip.includes('.')){
      var last=ip.slice(ip.lastIndexOf(':')+1);
      if(ipv4(last)===null)return false;
      ip=ip.slice(0,ip.lastIndexOf(':')+1)+'abcd:abcd';
    }
    if(!/^[a-fA-F0-9:]+$/.test(ip))return false;
    var halves=ip.split('::');if(halves.length>2)return false;
    function groups(part){return part===''?[]:part.split(':');}
    var a=groups(halves[0]),b=halves.length===2?groups(halves[1]):[];
    if(a.concat(b).some(function(s){return !/^[a-fA-F0-9]{1,4}$/.test(s);}))return false;
    return halves.length===2?a.length+b.length<8:a.length===8;
  }
  function prefix(mask) {
    var n=ipv4(mask); if(n===null) return null;
    var bits=n.toString(2).padStart(32,'0');
    return /^1*0*$/.test(bits)?bits.indexOf('0')===-1?32:bits.indexOf('0'):null;
  }
  function subnet(ip,mask) {
    var a=ipv4(ip),b=ipv4(mask),p=prefix(mask);
    if(a===null||b===null||p===null) return '';
    var n=(a&b)>>>0;
    return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join('.')+'/'+p;
  }
  function interfaceAddress(rec) {
    var code=field(rec,['ifaceType','ifaceMode']),zone=field(rec,['interfaceZone','ifaceZone']);
    function entry(names){for(var i=0;i<names.length;i++){var target=canon(names[i]);var e=rec.fields.find(function(e){return canon(e.base)===target;});if(e)return e;}return null;}
    function pair(ips,masks,gateways,label){return {ip:entry(ips),mask:entry(masks),gateway:entry(gateways||[]),mode:label};}
    var direct=pair(['ifaceIp','interfaceIp','iface_ipv4_address'],['ifaceMask','ifaceSubnetMask','iface_static_netmask'],['ifaceGateway','interfaceGateway'],'Static');
    var lan=pair(['iface_lan_ip'],['iface_lan_mask'],['iface_lan_default_gw'],'Static');
    var stat=pair(['iface_static_ip'],['iface_static_mask'],['iface_static_gateway'],'Static');
    var mgmt=pair(['iface_mgmt_ip'],['iface_mgmt_netmask'],['iface_mgmt_default_gw'],'Management');
    var dhcp=pair(['iface_dhcp_ip'],['iface_dhcp_mask'],['iface_dhcp_gateway'],'DHCP');
    var chosen=null,mode=code||'Not specified';
    if(code==='0'||/^unassigned$/i.test(code))mode='Unassigned';
    else if(bool(field(rec,'iface_lan_portshield'))==='Enabled')mode='PortShield';
    else if(bool(field(rec,'iface_wire_mode'))==='Enabled')mode='Wire mode';
    else if(bool(field(rec,['iface_lan_l2_bridged','iface_nativebridge']))==='Enabled')mode='Layer 2 bridge';
    else if(bool(field(rec,'iface_lan_transparent'))==='Enabled')mode='Transparent';
    else if(code==='17')chosen=mgmt;
    else if(code==='6')chosen=lan;
    else if(code==='1')chosen=stat;
    else if(bool(field(rec,'iface_dhcp_enable'))==='Enabled'||/^dhcp$/i.test(code))chosen=dhcp;
    else if(direct.ip)chosen=direct;
    else if(!/^\d+$/.test(code)){
      var candidates=[lan,stat,mgmt].filter(function(p){return p.ip&&p.ip.value&&p.ip.value!=='0.0.0.0';});
      if(candidates.length===1)chosen=candidates[0];
      else if(candidates.length>1){mode='Address selection unresolved';}
    }else mode='Unrecognized type '+code;
    if(chosen&&!chosen.ip&&direct.ip)chosen=direct;
    if(chosen)mode=chosen.mode;
    var ip=chosen&&chosen.ip?chosen.ip.value:'';
    if(ip==='0.0.0.0')ip='';
    return {ip:ip,mask:ip&&chosen.mask?chosen.mask.value:'',gateway:chosen&&chosen.gateway&&chosen.gateway.value!=='0.0.0.0'?chosen.gateway.value:'',mode:mode,ipSource:chosen&&chosen.ip?chosen.ip.key:'',maskSource:ip&&chosen.mask?chosen.mask.key:'',rawType:code};
  }
  function summarize(r) {
    var af=/v6$/i.test(r.family)?'IPv6':'IPv4';
    var f=function(names,def){if(typeof names==='string')names=[names];if(af==='IPv6'&&(r.category==='policies'||r.category==='nat'))names=names.map(function(n){return n+'V6';});return field(r,names,def);}, v={};
    var nf=function(names,def){for(var i=0;i<names.length;i++){var value=f([names[i]]);if(value.trim())return value;}return def;};
    var id=r.index==='global'?'global settings':'#'+r.index;
    var settings=settingsSummary(r,f,nf);
    if(settings){v=settings;} else if(r.category==='interfaces'){
      var address=interfaceAddress(r),disabled=f(['iface_port_disabled']);
      v={name:nf(['ifaceName','iface_name','interfaceName','vlanName'],'Interface '+id),
        zone:f(['interfaceZone','ifaceZone','iface_zone','iface_zone_id','vlanZone'],'Not specified'),
        ip:address.ip,mask:address.mask,gateway:address.gateway,ipSource:address.ipSource,maskSource:address.maskSource,rawType:address.rawType,
        vlan:f(['ifaceVlanTag','iface_vlan_tag','ifaceVlan','vlanTag']),
        parent:f(['ifaceVlanParent','iface_vlan_parent','ifaceParent','vlanParent','interfaceParent','iface_parent_ifnum']),
        mode:address.mode,
        status:disabled!==''?(bool(disabled)==='Enabled'?'Disabled':bool(disabled)==='Disabled'?'Enabled':'Value '+disabled):status(r,'iface'),comment:f(['ifaceComment','iface_comment','interfaceComment','vlanComment']),
        ifnum:f(['ifaceIfNum','iface_ifnum','ifaceNum'])};
      v.network=subnet(v.ip,v.mask);
    } else if(r.category==='zones'){
      function profile(flags,profiles){var flag=f(flags,null);if(flag!==null)return bool(flag);var p=f(profiles);return p!==''?'Profile '+p:'Not specified';}
      v={name:nf(['zoneName','zoneId','zone_name','zoneObjId'],'Zone '+id),type:f(['zoneType','zoneSecurityType','zoneObjZoneType'],'Not specified'),
        gav:profile(['zoneGAV','zoneGavEnabled','zoneGavEnable'],['zoneObjGavProfile']),ips:profile(['zoneIPS','zoneIpsEnabled','zoneIpsEnable'],['zoneObjMyIDPProfile']),
        cfs:profile(['zoneCFS','zoneCfsEnabled','zoneCfsEnable'],['zoneObjCflProfile']),comment:f(['zoneComment'])};
    } else if(r.category==='policies'){
      v={name:nf(['policyName','policyComment','accessRuleName'],'Access rule '+id),ipVersion:af,
        sourceZone:f(['policySrcZone','accessRuleSrcZone'],'Not specified'),
        destinationZone:f(['policyDstZone','accessRuleDstZone'],'Not specified'),
        source:f(['policySrcNet','policySource','accessRuleSource'],null),
        destination:f(['policyDstNet','policyDestination','accessRuleDestination'],null),
        service:f(['policyDstSvc','policyService','accessRuleService'],null),
        action:action(f(['policyAction','accessRuleAction'])),status:bool(f(['policyEnabled','policyEnable','policyStatus','accessRuleEnabled'])),
        priority:f(['policyPriority','policyOrder'],'Not specified'),comment:f(['policyComment','accessRuleComment'])};
      ['source','destination','service'].forEach(function(k){v[k]=v[k]===null?'Not specified':v[k]===''?'Any':v[k];});
    } else if(r.category==='nat'){
      v={name:nf(['natPolicyName','natPolicyComment'],'NAT policy '+id),ipVersion:af,
        source:f(['natPolicyOrigSrc'],null),destination:f(['natPolicyOrigDst'],null),service:f(['natPolicyOrigSvc'],null),
        translatedSource:f(['natPolicyTransSrc'],null),translatedDestination:f(['natPolicyTransDst'],null),translatedService:f(['natPolicyTransSvc'],null),
        inbound:f(['natPolicySrcIface'],'Not specified'),outbound:f(['natPolicyDstIface'],'Not specified'),
        status:bool(f(['natPolicyEnabled','natPolicyEnable','natPolicyStatus'])),comment:f(['natPolicyComment'])};
      ['source','destination','service'].forEach(function(k){v[k]=v[k]===null?'Not specified':v[k]===''?'Any':v[k];});
      ['translatedSource','translatedDestination','translatedService'].forEach(function(k){v[k]=v[k]===null?'Not specified':v[k]===''?'Original':v[k];});
    } else if(r.category==='addresses'){
      var t=f(['addrObjType','addrObjV6Type','addrObjFqdnType','addressObjType']);
      var ip=f(['addrObjIp1','addrObjIP1','addrObjIp','addrObjV6Ip1','addrObjFqdn','addrObjFqdnName','fqdnObjDomain']);
      var second=f(['addrObjIp2','addrObjIP2','addrObjMask','addrObjV6Ip2']);
      var types={'1':'Host','2':'Range','4':'Network','8':'Group','512':'Host','1024':'Range','2048':'Network'};
      v={name:nf(['addrObjId','addrObjName','addrObjV6Id','addrObjIdV6','addrObjFqdnId','addrGrpId','addrGrpName','addressObjName','addressGroupName'],'Address record '+id),ipVersion:/fqdn/i.test(r.family)?'':/v6/i.test(r.family)?'IPv6':'IPv4',
        kind:/fqdn/i.test(r.family)?'FQDN':(/grp|group/i.test(r.family)?'Group':types[t] || (t?'Type '+t:'Not specified')),
        value:ip,secondary:second,zone:f(['addrObjZone','addrObjV6Zone','addrObjFqdnZone','addrGrpZone'],'Not specified'),
        comment:f(['addrObjComment','addrObjFqdnComment'])};
      var v6prefix=f(['addrObjV6PrefixLen']);
      if(t==='2048'&&v6prefix!=='')v.secondary='/'+v6prefix;
      v.network=t==='4'?subnet(ip,second):t==='2048'&&ipv6(ip+'/'+v6prefix)?ip+'/'+v6prefix:'';
      v.members=r.fields.filter(function(e){return e.base==='addro_atomToGrp'||(/member|addrObjGroup|addrGrp|addrObjGrp/i.test(e.base)&&!/id|name|type|zone|comment/i.test(e.base));}).map(function(e){return e.value;}).filter(Boolean).join(', ');
    } else if(r.category==='services'){
      var protocol=f(['svcObjIpType','svcObjProtocol','serviceObjProtocol']);
      var protocols={'6':'TCP','17':'UDP','1':'ICMP','58':'ICMPv6','47':'GRE','50':'ESP','51':'AH'};
      v={name:nf(['svcObjId','svcObjName','svcGrpId','svcGrpName','serviceObjName','serviceGroupName'],'Service record '+id),
        kind:f(['svcObjType'])==='2'||/grp|group/i.test(r.family)?'Group':'Service',
        protocol:protocols[protocol]||protocol||'Not specified',
        start:f(['svcObjPort1','svcObjPortStart','serviceObjPortStart']),end:f(['svcObjPort2','svcObjPortEnd','serviceObjPortEnd']),
        comment:f(['svcObjComment'])};
      v.ports=v.start?(v.end&&v.end!==v.start?v.start+' - '+v.end:v.start):'Not specified';
      v.members=r.fields.filter(function(e){return e.base==='so_atomToGrp'||(/member|svcObjGroup|svcGrp|svcObjGrp/i.test(e.base)&&!/id|name|type|comment/i.test(e.base));}).map(function(e){return e.value;}).filter(Boolean).join(', ');
      if(v.kind==='Group'){v.protocol='';v.ports='';}
    } else if(r.category==='routes'){
      v={name:nf(['pbrObjId','routePolicyName','routeName','rpolName','routePolicyComment','rpolComment','staticRouteName'],'Routing record '+id),
        source:f(['pbrObjSrc','routePolicySrc','routePolicySrcNet','rpolSrc','rpolSrcNet','routeSrc'],null),
        destination:f(['pbrObjDst','routePolicyDst','routePolicyDstNet','rpolDst','rpolDstNet','routeDst','routeDest','routeDestination','staticRouteDest','ipRouteDest'],null),
        service:f(['pbrObjSvc','routePolicySvc'],null),
        mask:f(['routePolicyMask','rpolMask','routeMask','staticRouteMask','ipRouteMask']),
        gateway:f(['pbrObjGw','routePolicyGw','routePolicyGateway','rpolGw','rpolGateway','routeGw','routeGateway','staticRouteGateway','ipRouteGateway'],'Not specified'),
        interface:nf(['pbrObjIfaceName','pbrObjIface','routePolicyIface','rpolIface','rpolInterface','routeIface','routeInterface','staticRouteInterface'],'Not specified'),
        metric:f(['pbrObjMetric','routePolicyMetric','rpolMetric','routeMetric','staticRouteMetric'],'Not specified'),nextHopCount:f(['pbrObjNexthopNum'],'Not specified'),
        status:bool(f(['routePolicyEnabled','rpolEnabled','routeEnabled','staticRouteEnabled'])),comment:f(['pbrObjComment','routePolicyComment','rpolComment','routeComment'])};
      ['source','destination','service'].forEach(function(k){v[k]=v[k]===null?'Not specified':v[k]===''?'Any':v[k];});
      v.additionalNextHops=[2,3,4].filter(function(n){return f('pbrObjGw'+n)!==''||!['','-1','4294967295'].includes(f('pbrObjIface'+n));}).map(function(n){return (f('pbrObjGw'+n)||'Gateway not specified')+' / '+nf(['pbrObjIfaceName'+n,'pbrObjIface'+n],'Interface not specified');}).join('; ');
    } else if(r.category==='vpn'){
      v={name:nf(['vpnPolicyName','vpnName','ipsecName','sslVpnName','ikeName'],'VPN '+r.family+' '+id),
        peer:f(['ipsecGwAddr','vpnPolicyGateway','vpnGateway','vpnPeer','ipsecGateway','ikeGateway'],'Not specified'),
        local:f(['ipsecLocalNetwork','vpnPolicyLocalNetwork','vpnLocalNetwork','vpnLocalNet'],'Not specified'),
        remote:f(['ipsecRemoteNetwork','vpnPolicyRemoteNetwork','vpnRemoteNetwork','vpnRemoteNet'],'Not specified'),
        status:hasField(r,'ipsecSaDisabled')?(bool(f('ipsecSaDisabled'))==='Enabled'?'Disabled':bool(f('ipsecSaDisabled'))==='Disabled'?'Enabled':'Value '+f('ipsecSaDisabled')):bool(f(['vpnPolicyEnabled','vpnEnabled','ipsecEnabled','sslVpnEnabled','ikeEnabled'])),comment:f(['vpnPolicyComment','vpnComment'])};
    } else if(r.category==='network'&&r.family==='dns'){
      v={name:'DNS settings',family:'DNS',status:'Not specified',fields:String(r.fields.length),comment:'',
        primary:nf(['dnsPrimaryServer','dnsSrvAddr','dnsServer1','dns_server_one'],''),secondary:nf(['dnsSecondaryServer','dnsServer2','dns_server_two'],''),tertiary:nf(['dnsTertiaryServer','dnsServer3','dns_server_three'],''),
        useStatic:hasField(r,'dns_use_static_servers')?bool(f('dns_use_static_servers')):'',proxy:hasField(r,'dnsProxy_enable')?bool(f('dnsProxy_enable')):'',cache:hasField(r,'dnsCache_enable')?bool(f('dnsCache_enable')):''};
      v.dns=Array.from(new Set([v.primary,v.secondary,v.tertiary].filter(Boolean))).join(', ');
      v.dns6=Array.from(new Set([f(['v6dns_server_one','v6DnsServer1']),f(['v6dns_server_two','v6DnsServer2']),f(['v6dns_server_three','v6DnsServer3'])].filter(Boolean))).join(', ');
      if(hasField(r,'v6dns_use_static_srvs')){v.useStatic6=bool(f('v6dns_use_static_srvs'));v.dns6Mode=v.useStatic6==='Enabled'?'Static':v.useStatic6==='Disabled'?'Dynamic (saved static servers below)':v.useStatic6;}
      if(v.useStatic==='Disabled'&&v.dns)r.notes=['Static DNS override is disabled. The listed addresses are saved server settings.'];
      if(v.useStatic6==='Disabled'&&v.dns6)r.notes=(r.notes||[]).concat(['Static IPv6 DNS override is disabled. The listed IPv6 addresses are saved server settings.']);
    } else if(r.category==='network'&&r.family==='dhcppool'){
      v={name:nf(['prefs_dhdynComment'],'DHCP pool '+id),family:'DHCP pool',start:f('prefs_dhdynstart'),end:f('prefs_dhdynend'),mask:f('prefs_dhdynsubnetmask'),gateway:f('prefs_dhdynrouter'),dns:[f('prefs_dhdyndns0'),f('prefs_dhdyndns1'),f('prefs_dhdyndns2')].filter(Boolean).join(', '),leaseMinutes:f('prefs_dhdynlease'),status:bool(f('prefs_dhdynscopeactive')),fields:String(r.fields.length)};
    } else if(r.category==='identities'){
      var groupName=nf(['userGroupObjId','userGroupName','localGroupName','groupObjName','groupObjId'],''),userName=nf(['userObjId','userObjName','userName','usrName'],''),server=nf(['ldapSrvrHostName','ldapServer','radiusServer','radiusServerAddress','ssoTsaHost'],''),isGroup=!!groupName||/^(localgroup|groupobj|usergroup)$/.test(r.family)&&r.index!=='global',isUser=!isGroup&&(!!userName||/^(userobj|user|usr)$/.test(r.family)&&r.index!=='global');
      v={name:isGroup?groupName||'User group '+id:isUser?userName||'User '+id:server?(familyNamesForIdentity(r.family)+' / '+server):familyNamesForIdentity(r.family)+' settings',kind:isGroup?'Group':isUser?'User':server?'Authentication server':'Authentication settings',family:r.family,fields:String(r.fields.length),status:bool(f(['userEnabled','usrEnabled','ldapSrvrEnabled','radiusEnabled','ssoTsaEnabled'])),comment:nf(['userObjComment','userGroupObjComment','userComment','usrComment'],''),server:server,port:f(['ldapSrvrPort','ldapPort','radiusPort','ssoTsaPort']),email:f(['userObjOtpEmail','userEmail','usrEmail']),vpnAccess:f(['userObjVpnDestNet','userGroupObjVpnDestNet']),directory:f(['ldapSrvrBindTree','ldapBaseDn']),domain:f(['ldapSrvrUsrDomain','ldapDomain'])};
      if(isGroup){r.members=r.fields.filter(function(e){return e.base==='uo_atomToGrp'||/^(?:userGroupMember|localGroupMember|groupObjMember)/i.test(e.base);}).map(function(e){return e.value;}).filter(Boolean);v.members=r.members.join(', ');}
      if(isUser){r.groups=r.fields.filter(function(e){return /^(?:userGroup|usrGroup)$/.test(e.base);}).map(function(e){return e.value;}).filter(Boolean);v.groups=r.groups.join(', ');}
    } else {
      var title={network:'Network settings',security:'Security settings',identities:'Identity settings',certificates:'Certificate settings',system:'System settings',other:'Other settings'}[r.category];
      var fallbackTitle=r.category==='other'?friendlyFieldName(r.fields.length===1?r.fields[0].base:r.family)+' settings':title+' / '+r.family;
      fallbackTitle=fallbackTitle.charAt(0).toUpperCase()+fallbackTitle.slice(1);
      v={name:nf([r.family+'Name',r.family+'Id','userName','usrName','dhcpName','certName','certificateName'],fallbackTitle+(r.index==='global'?'':' #'+r.index)),
        family:r.family,status:bool(f([r.family+'Enabled',r.family+'Enable'])),
        fields:String(r.fields.length),comment:f([r.family+'Comment'])};
      if(r.category==='other'){v.recognized='No';v.topic='Uncategorized fields';v.explanation='The feature represented by these fields is not recognized. Original names and values are preserved for review.';v.settingNames=Array.from(new Set(r.fields.map(function(e){return friendlyFieldName(e.base);}))).join(', ');}
    }
    // Keep meaningful entities distinct from the internal settings around them.
    // These aliases enrich summaries only. Original entries are never discarded.
    if(r.category==='identities'&&!/^(?:User|Group)$/.test(v.kind||'')){
      var authServer=nf(['radiusSrvrHost','radiusServer','radiusServerAddress','ldapSrvrHostName','ldapServer','ssoTsaHost','ciaAuthAgentIP','snwlRadiusServerIp','Tacacs_server','tacacsServer'],'');
      if(authServer&&authServer!=='0.0.0.0'){
        v.server=authServer;v.kind='Authentication server';v.authMethod=/radius/i.test(r.family)?'RADIUS':/ldap/i.test(r.family)?'LDAP':/tacacs/i.test(r.family)?'TACACS+':'Single sign-on';v.name=v.authMethod+' / '+authServer;
        v.port=nf(['radiusSrvrPort','ldapSrvrPort','ssoTsaPort','ciaAuthPort','snwlRadiusServerPort'],'');
        v.status=bool(f(['radiusSrvrIsEnabled','ldapSrvrEnabled','ssoTsaEnabled']));
      }
    }
    if(r.category==='network'&&r.family==='dhcpreservation'){
      Object.assign(v,{kind:'DHCP reservation',section:'dhcp',ip:nf(['prefs_dhstaticip','prefs_dhstatip','prefs_dhfixip','dhcpStaticIp'],''),mac:nf(['prefs_dhstatichw','prefs_dhstatmac','prefs_dhfixmac','dhcpStaticMac'],''),hostname:f(['prefs_dhstaticname','dhcpStaticName']),gateway:f('prefs_dhstaticrouter'),mask:f('prefs_dhstaticsubnetmask'),domain:f('prefs_dhstaticdomainname'),dns:[f('prefs_dhstaticdns0'),f('prefs_dhstaticdns1'),f('prefs_dhstaticdns2')].filter(Boolean).join(', '),status:bool(f('prefs_dhstaticscopeactive')),comment:f('prefs_dhStatComment')});
      v.name=v.hostname||v.comment||(v.ip?'Reservation '+v.ip:'DHCP reservation '+id);
    }
    if(r.category==='vpn'&&r.family==='ssl-vpn-server'){
      v.kind='Remote access VPN';v.vpnType='SSL VPN';v.name='SSL VPN';v.start=f('SslvpnsPPPStartIp');v.end=f('SslvpnsPPPEndIp');v.addressPools=[v.start,v.end].filter(function(x){return x&&x!=='0.0.0.0';}).join(' to ');v.port=f('sslvpnSvcPort');v.dns=[f('SslvpnsDnsServer1'),f('SslvpnsDnsServer2')].filter(function(x){return x&&x!=='0.0.0.0';}).join(', ');
    }
    if(r.category==='vpn'&&r.family==='l2tp-server'&&r.index==='global'){
      v.kind='Remote access VPN';v.vpnType='L2TP';v.name='L2TP VPN';v.start=f('L2TPsPPPStartIp');v.end=f('L2TPsPPPEndIp');v.addressPools=[v.start,v.end].filter(function(x){return x&&x!=='0.0.0.0';}).join(' to ');v.status=bool(f('L2TPServerEnabled'));
    }
    if(r.category==='security'){
      var profileName=nf(['cfsPolicyName','cfsProfileObjId','cfsActionObjId','appControlPolicyName','appRuleName'],'');if(profileName){v.name=profileName;v.kind='Security profile';}
    }
    if(r.category==='certificates'){
      var certificateName=nf(['certName','certificateName','pkiPrefNameThirdCert'],'');if(certificateName){v.name=certificateName;v.kind='Certificate';}
    }
    if(r.category==='system'&&r.family==='system'&&r.index==='global')v.name='Device configuration';
    r.summary=v; r.name=v.name; return r;
  }
  function familyNamesForIdentity(family){return {ldap:'LDAP',radius:'RADIUS',sso:'Single sign-on',auth:'Authentication',user:'User',userobj:'User',usergroup:'User group',usr:'User'}[family]||family;}
  function decodeComponent(s, plus, warnings) {
    var source=plus?s.replace(/\+/g,' '):s;
    try { return decodeURIComponent(source); }
    catch(e){warnings.malformedEncoding++;return source;}
  }
  function decodeBase64(s) {
    var v=s.replace(/\s/g,'').replace(/&+$/,'').replace(/-/g,'+').replace(/_/g,'/');
    if(!/^[A-Za-z0-9+/]*={0,2}$/.test(v)||v.length%4===1||v.length<4) return null;
    try{
      var bin=atob(v.padEnd(v.length+(4-v.length%4)%4,'='));
      var bytes=Uint8Array.from(bin,function(c){return c.charCodeAt(0);});
      var decoded;
      try{decoded=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}
      catch(e){decoded=new TextDecoder('windows-1252').decode(bytes);}
      return decoded;
    }catch(e){return null;}
  }
  function entryList(payload,options,warnings) {
    var tokens=payload.includes('&')?payload.split('&'):payload.split(/\r?\n/);
    var entries=[], unparsed=[];
    tokens.forEach(function(token,idx){
      if(!token.trim())return;
      var pos=token.indexOf('=');
      if(pos<=0){unparsed.push({position:idx,text:token});return;}
      var rawKey=token.slice(0,pos).trim(),rawValue=token.slice(pos+1);
      if(!rawKey||/[\u0000-\u001f]/.test(rawKey)){unparsed.push({position:idx,text:token});return;}
      var key=decodeComponent(rawKey,options.plusAsSpace,warnings),value=decodeComponent(rawValue,options.plusAsSpace,warnings);
      entries.push({key:key,value:value,encodedKey:rawKey,encodedValue:rawValue,position:idx});
    });
    if(entries.length>MAX_FIELDS)throw new Error('The file contains more than 250,000 fields. Split the decoded file into smaller sections.');
    return {entries:entries,unparsed:unparsed};
  }
  function parse(input, options) {
    options=options||{};
    if(importers&&importers.detect(input))return importers.parse(input,options);
    if(typeof input!=='string'||!input.trim())throw new Error('Choose a SonicWall EXP file or paste a decoded key=value configuration.');
    if(input.length>MAX_CHARS)throw new Error('The file is too large. The supported file size is 25 MB.');
    var source=input.replace(/^\uFEFF/,''),trimmed=source.trim(),format='Decoded text',payload=source;
    var warnings={malformedEncoding:0,duplicates:0};
    var data;
    if(trimmed[0]==='{'){
      var obj;
      try{obj=JSON.parse(source);}catch(e){throw new Error('This JSON file is not valid. Import an EXP file or JSON exported by Config Studio.');}
      if(!obj||obj.format!=='sonicwall-config-studio'||!Array.isArray(obj.entries))throw new Error('Unsupported JSON format. Use a JSON export from this application.');
      if(obj.entries.length>MAX_FIELDS)throw new Error('The file contains more than 250,000 fields.');
      var entries=obj.entries.map(function(e,i){
        if(!e||typeof e.key!=='string'||typeof e.value!=='string')throw new Error('Invalid JSON field at position '+(i+1)+'.');
        return {key:e.key,value:e.value,encodedKey:encodeURIComponent(e.key),encodedValue:encodeURIComponent(e.value),position:i};
      });
      data={entries:entries,unparsed:Array.isArray(obj.unparsed)?obj.unparsed.map(function(x,i){return {position:Number.isInteger(x.position)?x.position:i,text:String(x.text||'')};}):[]};
      if(obj.warnings&&Number.isInteger(obj.warnings.malformedEncoding)&&obj.warnings.malformedEncoding>0)warnings.malformedEncoding=obj.warnings.malformedEncoding;
      if(obj.meta&&obj.meta.demo===true)options.demo=true;
      payload=entries.map(function(e){return e.encodedKey+'='+e.encodedValue;}).join('&');
      format='Config Studio JSON';
    } else {
      var b64=decodeBase64(source);
      if(b64!==null&&/(?:^|[&\n])[ \t]*[\w.\[\]-]+\s*=/.test(b64)){payload=b64;format='SonicWall EXP / Base64';}
      else if(b64!==null&&/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(b64))throw new Error('No readable configuration fields were found. This content decodes to binary data. Encrypted and proprietary binary files are not supported.');
      else if(!/(?:^|[&\n])[ \t]*[\w.\[\]-]+\s*=/.test(source))throw new Error('No readable configuration fields were found. Use a standard Base64 EXP export or decoded key=value text. Encrypted or proprietary binary files are not supported.');
      data=entryList(payload,options,warnings);
    }
    if(!data.entries.length)throw new Error('The file does not contain any usable key=value settings.');
    var seen=new Set(),groups=new Map();
    data.entries.forEach(function(e,i){
      e.ordinal=i;
      var split=splitKey(e.key);e.base=split.base;e.index=split.index;e.member=split.member;
      e.category=category(e.base);e.family=family(e.base,e.category);
      if(seen.has(e.key)) warnings.duplicates++;seen.add(e.key);
    });
    var ipsecIndices=new Set(data.entries.filter(function(e){return e.base==='ipsecName';}).map(function(e){return e.index;}));
    data.entries.forEach(function(e){
      if(e.index!=='global'&&ipsecIndices.has(e.index)&&/^(?:vpnPolicyType|vpnTcpAcceleration|vpnWxaGroup|ikePreemptSecGw|vpnPrimaryDetectInterval)$/i.test(e.base))e.family='ipsec';
      e.recordId=e.category+':'+e.family+':'+e.index;
      if(!groups.has(e.recordId))groups.set(e.recordId,{id:e.recordId,category:e.category,family:e.family,index:e.index,fields:[]});
      groups.get(e.recordId).fields.push(e);
    });
    // Legacy SonicOS stores group membership in separate indexed edge tables.
    // Move the original edge fields into a unique destination group without
    // changing their key, value, order in the payload, or original index.
    [['addro_','addresses',['addrObjId','addrObjV6Id'],['addrObjType','addrObjV6Type'],'8'],['so_','services',['svcObjId'],['svcObjType'],'2'],['uo_','identities',['userGroupObjId','userGroupName','localGroupName'],null,null]].forEach(function(spec){
      var targets=new Map(),edges=new Map();
      Array.from(groups.values()).filter(function(r){return r.category===spec[1]&&(spec[3]?field(r,spec[3])===spec[4]:field(r,spec[2])!=='');}).forEach(function(r){var name=field(r,spec[2]);if(!targets.has(name))targets.set(name,[]);targets.get(name).push(r);});
      data.entries.filter(function(e){return e.base===spec[0]+'atomToGrp'||e.base===spec[0]+'grpToGrp';}).forEach(function(e){if(!edges.has(e.index))edges.set(e.index,[]);edges.get(e.index).push(e);});
      edges.forEach(function(es){
        var destination=es.find(function(e){return e.base===spec[0]+'grpToGrp';});
        var candidates=destination&&targets.get(destination.value);
        if(!candidates||candidates.length!==1)return;
        var target=candidates[0];
        es.forEach(function(e){var owner=groups.get(e.recordId);owner.fields=owner.fields.filter(function(old){return old!==e;});if(!owner.fields.length)groups.delete(owner.id);e.category=target.category;e.family=target.family;e.recordId=target.id;target.fields.push(e);});
      });
    });
    groups.forEach(function(r){r.fields.sort(function(a,b){return a.ordinal-b.ordinal;});});
    var records=Array.from(groups.values()).map(summarize);
    records.filter(function(r){return r.category==='identities'&&r.summary.kind==='User';}).forEach(function(r){r.groups=Array.from(new Set((r.groups||[]).concat(records.filter(function(g){return g.category==='identities'&&g.summary.kind==='Group'&&(g.members||[]).includes(r.name);}).map(function(g){return g.name;}))));r.summary.groups=r.groups.join(', ');});
    var sslServer=records.find(function(r){return r.family==='ssl-vpn-server'&&r.index==='global';}),sslListener=records.find(function(r){return r.family==='sslvpn'&&r.index==='global';});
    if(sslServer&&sslListener){sslServer.summary.interfaces=field(sslListener,'sslvpnIface');sslListener.relatedRecordId=sslServer.id;}
    var categories={};
    CATEGORIES.forEach(function(c){categories[c.id]=records.filter(function(r){return r.category===c.id;});});
    var lookup={interfaces:Object.create(null),zones:Object.create(null),addresses:Object.create(null),services:Object.create(null)};
    ['interfaces','zones','addresses','services'].forEach(function(c){
      categories[c].forEach(function(r){
        if(!lookup[c][r.name])lookup[c][r.name]=r.id;
        r.fields.filter(function(e){return /uuid|guid|instanceId/i.test(e.base);}).forEach(function(e){if(e.value)lookup[c][e.value]=r.id;});
        if(c==='interfaces'){
          if(r.summary.ifnum!=='')lookup[c][r.summary.ifnum]=r.id;
        }
      });
    });
    function top(names) {
      for(var i=0;i<names.length;i++)for(var j=0;j<data.entries.length;j++)if(canon(data.entries[j].key)===canon(names[i])&&data.entries[j].value.trim())return data.entries[j].value;
      return '';
    }
    var meta={vendor:'SonicWall',vendorId:'sonicwall',name:top(['firewallName','deviceName','sysName','systemName','hostName','hostname']),
      model:top(['firewallModel','deviceModel','productName','shortProdName','model']),
      productName:top(['productName','shortProdName']),shortProductName:top(['shortProdName']),hardwareId:top(['hardwareId']),
      firmware:top(['firmwareVersion','romVersion','firmware','sysVersion','version','buildNum','currentFirmwareVers']),
      serial:top(['serialNumber','serial','deviceSerialNumber']),
      filename:options.filename||'pasted-configuration',format:format,importedAt:new Date().toISOString(),
      demo:!!options.demo,plusAsSpace:!!options.plusAsSpace};
    meta.name=meta.name||(options.filename?options.filename.replace(/\.[^.]+$/,''):'Imported configuration');
    return {format:'sonicwall-config-studio',version:VERSION,meta:meta,entries:data.entries,unparsed:data.unparsed,records:records,categories:categories,lookup:lookup,warnings:warnings,decodedText:payload};
  }
  function redactValue(key,value,redact) { return redact&&secretKey(key)&&value!==''?'[REDACTED]':value; }
  function safeEntry(e,redact) { return {key:e.key,value:redactValue(e.key,e.value,redact),category:e.category,recordId:e.recordId,position:e.position}; }
  function exportJSON(model,redact) {
    if(importers&&model.meta.vendorId&&model.meta.vendorId!=='sonicwall')return importers.exportJSON(model,redact);
    return JSON.stringify({format:'sonicwall-config-studio',version:VERSION,meta:model.meta,
      redacted:!!redact,entries:model.entries.map(function(e){return safeEntry(e,redact);}),
      unparsed:model.unparsed.map(function(p){return {position:p.position,text:redact?'[Unparsed content omitted from redacted export]':p.text};}),
      notes:['Visual categories are inferred from field names. Original fields are authoritative.',''],
      warnings:model.warnings},null,2);
  }
  function readable(model,redact) {
    var lines=['Config Inspector '+VERSION,'Vendor: '+(model.meta.vendor||'SonicWall'),'Device: '+model.meta.name,'File: '+model.meta.filename,'Format: '+model.meta.format,
      'Sensitive fields: '+(redact?'redacted by field name':'included'), ''];
    CATEGORIES.forEach(function(c){
      var rs=model.categories[c.id].filter(function(r){return !r.summary.featureRoot;});if(!rs.length)return;
      lines.push('['+c.label+']');
      rs.forEach(function(r){lines.push('');lines.push('# '+r.name+' ('+r.id+')');
        r.fields.forEach(function(e){lines.push(e.key+'='+redactValue(e.key,e.value,redact).replace(/\\/g,'\\\\').replace(/\r/g,'\\r').replace(/\n/g,'\\n'));});
      });lines.push('');
    });
    if(model.unparsed.length){lines.push('[Unparsed fragments]');model.unparsed.forEach(function(p){lines.push(redact?'[Omitted from redacted export]':p.text);});}
    return lines.join('\n');
  }
  function payload(model,redact) {
    if(!redact)return model.decodedText||readable(model,false);
    if(model.meta.vendorId&&model.meta.vendorId!=='sonicwall')return readable(model,true);
    return model.entries.map(function(e){return encodeURIComponent(e.key)+'='+encodeURIComponent(redactValue(e.key,e.value,true));}).join('&');
  }
  function csvCell(value) {
    var s=String(value===null||value===undefined?'':value);
    if(/^[\s\u0000-\u001f]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"';
  }
  function csv(rows) {return '\uFEFF'+rows.map(function(row){return row.map(csvCell).join(',');}).join('\r\n');}
  function inventoryCSV(model,redact,categoryId) {
    var rows=[['Category','Record ID','Record name','Field','Value']];
    var names=new Map(model.records.map(function(r){return [r.id,r.name];}));
    model.entries.filter(function(e){return !categoryId||e.category===categoryId;}).forEach(function(e){
      rows.push([e.category,e.recordId,names.get(e.recordId),e.key,redactValue(e.key,e.value,redact)]);
    });
    return csv(rows);
  }
  function escapeHTML(value) {return String(value===null||value===undefined?'':value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function report(model,redact) {
    var h=escapeHTML;
    var nav=CATEGORIES.filter(function(c){return model.categories[c.id].some(function(r){return !r.summary.featureRoot;});}).map(function(c){return '<a href="#'+c.id+'">'+h(c.label)+'</a>';}).join(' ');
    var sections=CATEGORIES.map(function(c){
      var rs=model.categories[c.id].filter(function(r){return !r.summary.featureRoot;});if(!rs.length)return '';
      return '<section id="'+c.id+'"><h2>'+h(c.label)+' <small>'+rs.length+' records</small></h2>'+rs.map(function(r){
        return '<article><h3>'+h(r.name)+'</h3><p class="id">'+h(r.id)+'</p><table><thead><tr><th>Original field</th><th>Value</th></tr></thead><tbody>'+r.fields.map(function(e){
          return '<tr><td>'+h(e.key)+'</td><td>'+h(redactValue(e.key,e.value,redact))+'</td></tr>';
        }).join('')+'</tbody></table></article>';
      }).join('')+'</section>';
    }).join('');
    var unparsed=model.unparsed.length?'<section><h2>Unparsed fragments</h2><pre>'+h(redact?'Content omitted from redacted export.':model.unparsed.map(function(p){return p.text;}).join('\n'))+'</pre></section>':'';
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+h(model.meta.name)+' - configuration report</title><style>body{font:14px/1.6 Calibri,Arial,sans-serif;margin:40px auto;max-width:1120px;padding:0 25px;color:#243047;background:#f6f8fc}h1{font-size:30px;margin-bottom:4px}h2{margin-top:38px;border-bottom:1px solid #dbe1ec;padding-bottom:10px}small{font-size:13px;color:#67718a;font-weight:400}nav{display:flex;flex-wrap:wrap;gap:8px;margin:25px 0}a{color:#4e55c9;background:#eaeafa;padding:5px 10px;border-radius:6px;text-decoration:none}article{background:white;border:1px solid #dbe1ec;border-radius:9px;padding:20px;margin:15px 0;break-inside:avoid}h3{margin:0}.id{color:#68718a;font-size:12px}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{text-align:left;border-bottom:1px solid #e6eaf2;padding:9px;overflow-wrap:anywhere;white-space:pre-wrap;vertical-align:top}th{background:#f5f6fa}td:first-child{font-family:Consolas,monospace;width:40%}pre{white-space:pre-wrap;overflow-wrap:anywhere}@media print{body{background:white;margin:0;padding:15px}nav{display:none}article{border-radius:0}h2{break-after:avoid}}</style></head><body><h1>'+h(model.meta.name)+'</h1><p>Firewall configuration report'+(model.meta.demo?' / EXAMPLE DATA':'')+'</p><p>'+h(model.meta.filename)+' / '+h(model.meta.format)+' / '+model.entries.length+' fields</p><p>Sensitive fields '+(redact?'redacted by field name':'included')+'. Categories are inferred from field names. Original fields are authoritative.</p><nav>'+nav+'</nav>'+sections+unparsed+'<p>Generated by Config Inspector '+VERSION+'</p></body></html>';
  }
  function compare(before,after,redact) {
    function group(model){var m=new Map();model.entries.forEach(function(e){if(!m.has(e.key))m.set(e.key,[]);m.get(e.key).push(e.value);});return m;}
    var a=group(before),b=group(after),keys=Array.from(new Set(Array.from(a.keys()).concat(Array.from(b.keys())))).sort();
    var result=[];
    keys.forEach(function(k){
      var av=a.get(k),bv=b.get(k);if(JSON.stringify(av)===JSON.stringify(bv))return;
      var kind=!av?'Added':!bv?'Removed':'Changed',base=splitKey(k).base;
      result.push({key:k,category:category(base),kind:kind,before:av?av.map(function(v){return redactValue(k,v,redact);}).join('\n'):'',
        after:bv?bv.map(function(v){return redactValue(k,v,redact);}).join('\n'):'',sensitive:secretKey(k)});
    });return result;
  }
  // Match only unique identities. Duplicate names are kept separate and flagged rather than guessed.
  function compareRecords(before,after,redact,options) {
    options=options||{};
    function identity(model,r){return JSON.stringify([model.meta.vendorId||'sonicwall',r.scope||'global',r.category,r.family,r.name]);}
    function index(model){var map=new Map();model.records.forEach(function(r){var key=identity(model,r);if(!map.has(key))map.set(key,[]);map.get(key).push(r);});return map;}
    function settings(r){
      var map=new Map(),paths=r.fields.map(function(e){return e.key.replace(/line\[\d+\]/g,'line').split('/').slice(0,-1);}),common=paths.length?paths[0].slice():[];
      paths.forEach(function(path){while(common.length&&common.some(function(v,i){return path[i]!==v;}))common.pop();});
      r.fields.forEach(function(e){
        if(/^line\[\d+\]\//.test(e.key)&&!String(e.value).trim())return;
        var key=e.key.indexOf('/')>=0?e.key.replace(/line\[\d+\]/g,'line').split('/').slice(common.length).join('/'):(e.base||e.key)+(e.member?' / '+e.member:'');
        if(!map.has(key))map.set(key,[]);map.get(key).push({value:e.value,secret:secretKey(e.key)||secretKey(e.base)||/unrecognized-command/.test(e.base||'')&&secretKey(e.value)});
      });return map;
    }
    function changes(a,b,includeEqual){var keys=Array.from(new Set(Array.from(a.keys()).concat(Array.from(b.keys())))).sort();return keys.filter(function(k){return includeEqual||JSON.stringify((a.get(k)||[]).map(function(v){return v.value;}))!==JSON.stringify((b.get(k)||[]).map(function(v){return v.value;}));}).map(function(k){var av=a.get(k),bv=b.get(k),privateValue=(av||[]).concat(bv||[]).some(function(v){return v.secret;});function value(items){return items?items.map(function(v){return redact&&privateValue&&v.value!==''?'[REDACTED]':v.value;}).join('\n'):'';}return {key:k,kind:!av?'Added':!bv?'Removed':JSON.stringify(av.map(function(v){return v.value;}))===JSON.stringify(bv.map(function(v){return v.value;}))?'Unchanged':'Changed',before:value(av),after:value(bv),sensitive:privateValue};});}
    function summary(r){var map=new Map();Object.keys(r.summary||{}).filter(function(k){return !/^(fields|family|ipSource|maskSource)$/.test(k);}).forEach(function(k){var value=r.summary[k];map.set(k,[{value:typeof value==='object'?JSON.stringify(value):String(value==null?'':value),secret:secretKey(k)}]);});return map;}
    var a=index(before),b=index(after),result=[],unchanged=0,ambiguous=0;
    Array.from(new Set(Array.from(a.keys()).concat(Array.from(b.keys())))).forEach(function(key){var av=a.get(key)||[],bv=b.get(key)||[];
      if(av.length>1||bv.length>1){
        // Equal content is an unambiguous unchanged match even when names repeat.
        function fingerprint(r){function stable(map){return Array.from(map).sort(function(a,b){return a[0].localeCompare(b[0]);}).map(function(pair){return [pair[0],pair[1].map(function(v){return v.value;})];});}return JSON.stringify([stable(summary(r)),stable(settings(r))]);}
        var remaining=bv.map(function(r){return {record:r,fingerprint:fingerprint(r)};}),unmatched=[];
        av.forEach(function(r){var signature=fingerprint(r),at=remaining.findIndex(function(item){return item.fingerprint===signature;});if(at>=0){var matched=remaining.splice(at,1)[0].record;unchanged++;if(options.includeUnchanged)result.push({kind:'Unchanged',before:r,after:matched,ambiguous:false,summaryChanges:[],fieldChanges:[]});}else unmatched.push(r);});
        ambiguous+=unmatched.length+remaining.length;unmatched.forEach(function(r){result.push({kind:'Removed',before:r,after:null,ambiguous:true,summaryChanges:[],fieldChanges:[]});});remaining.forEach(function(item){result.push({kind:'Added',before:null,after:item.record,ambiguous:true,summaryChanges:[],fieldChanges:[]});});return;
      }
      var ar=av[0],br=bv[0],sc=ar&&br?changes(summary(ar),summary(br)):[],fc=ar&&br?changes(settings(ar),settings(br)):[];
      if(ar&&br&&!sc.length&&!fc.length){unchanged++;if(options.includeUnchanged)result.push({kind:'Unchanged',before:ar,after:br,ambiguous:false,summaryChanges:[],fieldChanges:[]});return;}
      result.push({kind:!ar?'Added':!br?'Removed':'Changed',before:ar||null,after:br||null,ambiguous:false,summaryChanges:sc,fieldChanges:fc});
    });
    // Possible renames remain separate Added/Removed objects with unchanged counts. A hint is
    // attached only when exactly one removed and one added object of the same vendor, scope,
    // category and family have identical, non-empty settings once each object's own name is
    // masked. Duplicate identities and repeated signatures are never paired.
    var renames=0,renameGroups=new Map();
    function renameSignature(r){
      var name=String(r.name==null?'':r.name),token='\u0000';
      function mask(v){v=String(v==null?'':v);return name.length>1?v.split(name).join(token):v;}
      var fields=Array.from(settings(r)).map(function(pair){return [mask(pair[0]),pair[1].map(function(v){return mask(v.value);})];}).sort(function(x,y){return x[0]<y[0]?-1:x[0]>y[0]?1:0;});
      if(!fields.some(function(pair){return pair[1].some(function(v){return v.split(token).join('').trim()!=='';});}))return null;
      var facts=Array.from(summary(r)).filter(function(pair){return pair[1][0].value!==name;}).map(function(pair){return [pair[0],mask(pair[1][0].value)];}).sort(function(x,y){return x[0]<y[0]?-1:x[0]>y[0]?1:0;});
      return JSON.stringify([fields,facts]);
    }
    result.forEach(function(item){
      if(item.ambiguous||(item.kind!=='Added'&&item.kind!=='Removed'))return;
      var r=item.before||item.after,model=item.before?before:after,signature=renameSignature(r);if(!signature)return;
      var key=JSON.stringify([model.meta.vendorId||'sonicwall',r.scope||'global',r.category,r.family,signature]);
      if(!renameGroups.has(key))renameGroups.set(key,{Added:[],Removed:[]});renameGroups.get(key)[item.kind].push(item);
    });
    renameGroups.forEach(function(group){
      if(group.Added.length!==1||group.Removed.length!==1)return;var added=group.Added[0],removed=group.Removed[0];
      if(added.after.name===removed.before.name)return;
      added.possibleRename={from:String(removed.before.name),id:removed.before.id};removed.possibleRename={to:String(added.after.name),id:added.after.id};renames++;
    });
    if(options.includeValues)result.forEach(function(item){item.summaryRows=changes(item.before?summary(item.before):new Map(),item.after?summary(item.after):new Map(),true);item.fieldRows=changes(item.before?settings(item.before):new Map(),item.after?settings(item.after):new Map(),true);});return {items:result,unchanged:unchanged,ambiguous:ambiguous,renames:renames};
  }
  function resolve(model,type,value,ipVersion,scope) {
    if(type==='identities'&&(!model.meta.vendorId||model.meta.vendorId==='sonicwall')){var identities=(model.categories.identities||[]).filter(function(r){return r.name===value||r.id===value||r.fields.some(function(e){return /instanceId/i.test(e.base)&&e.value===value;});});return identities.length===1?identities[0]:null;}
    if(model.meta.vendorId&&model.meta.vendorId!=='sonicwall'){
      var matches=(model.categories[type]||[]).filter(function(r){return (!['IPv4','IPv6'].includes(ipVersion)||type!=='addresses'||!r.summary.ipVersion||r.summary.ipVersion===ipVersion)&&(r.name===value||r.id===value||(r.aliases||[]).includes(value));});
      if(scope){var scopes=[scope].concat(model.scopeParents&&model.scopeParents[scope]||[]);if(model.meta.vendorId==='paloalto'&&['addresses','services'].includes(type)&&matches.filter(function(r){return scopes.includes(r.scope);}).length>1)return null;for(var i=0;i<scopes.length;i++){var local=matches.filter(function(r){return r.scope===scopes[i]||(r.scopes||[]).includes(scopes[i]);});if(local.length===1)return local[0];if(local.length>1)return null;}return null;}
      return matches.length===1?matches[0]:null;
    }
    if(ipVersion&&(type==='addresses')){var match=model.categories[type].find(function(r){return r.summary.ipVersion===ipVersion&&(r.name===value||r.fields.some(function(e){return /uuid|guid|instanceId/i.test(e.base)&&e.value===value;}));});if(match)return match;}
    var id=model.lookup[type]&&model.lookup[type][value];
    return id?model.records.find(function(r){return r.id===id;}):null;
  }
  function interfaceHierarchy(records) {
    var nodes=records.map(function(r){var match=String(r.name).match(/^(.+?)(?::V|\.)(\d+)$/i);return {record:r,parent:null,children:[],unresolved:false,parentLabel:'',vlanTag:r.summary.vlan||(match?match[2]:'')};});
    var byName=new Map(),byNumber=new Map(),byIndex=new Map();
    function key(value){return String(value===undefined||value===null?'':value).trim().toLowerCase();}
    nodes.forEach(function(n){
      var r=n.record,s=r.summary||{};
      if(r.index==='global')return;
      if(!byName.has(key(r.name)))byName.set(key(r.name),n);
      if(s.ifnum!==''&&s.ifnum!==undefined&&!byNumber.has(key(s.ifnum)))byNumber.set(key(s.ifnum),n);
      if(!byIndex.has(key(r.index)))byIndex.set(key(r.index),n);
    });
    nodes.forEach(function(n){
      var r=n.record,s=r.summary||{},match=String(r.name).match(/^(.+?)(?::V|\.)(\d+)$/i);
      var hasVlan=s.vlan!==undefined&&s.vlan!==''&&String(s.vlan)!=='0';
      // A switch SVI routes a VLAN and is not a child of an arbitrary physical port.
      if(/^(?:aruba-aos|aruba-cx|aruba-instant-on|cisco|arista-eos|huawei-vrp|juniper|meraki)$/.test(r.id.split(':')[0])&&!s.parent&&!r.parentId&&(/^(?:vlan\s*\d+|(?:irb|vlan|rvi)\.\d+)$/i.test(r.name)||/SVI|VLAN interface|routed VLAN/i.test(s.interfaceType||'')))return;
      if(r.index==='global'||(!match&&!hasVlan&&r.family!=='vlan'&&!r.parentId&&!(r.scope&&s.parent)))return;
      var explicit=key(s.parent),inferred=match&&byName.get(key(match[1]));
      if(r.parentId){var exact=nodes.find(function(n){return n.record.id===r.parentId;});if(exact&&exact!==n){n.parent=exact;return;}n.unresolved=true;n.parentLabel=String(s.parent||'Not specified');return;}
      if(r.scope){var scoped=nodes.filter(function(n){return n.record.scope===r.scope&&(key(n.record.name)===explicit||match&&key(n.record.name)===key(match[1]));});if(scoped.length===1){n.parent=scoped[0];return;}inferred=null;}
      // Interface names disambiguate reused numeric firmware references.
      var p=inferred||(!r.scope&&(byName.get(explicit)||byNumber.get(explicit)||byIndex.get(explicit)));
      n.parentLabel=inferred?inferred.record.name:String(s.parent||match&&match[1]||'Not specified');
      if(p&&p!==n)n.parent=p;
      else {n.unresolved=true;n.parentLabel=String(s.parent||match&&match[1]||'Not specified');}
    });
    // Break every cycle before creating children. No record may disappear.
    nodes.forEach(function(n){
      var seen=new Set([n]),p=n.parent;
      while(p){if(seen.has(p)){n.parent=null;n.unresolved=true;break;}seen.add(p);p=p.parent;}
    });
    nodes.forEach(function(n){if(n.parent)n.parent.children.push(n);});
    function order(a,b){
      var av=a.vlanTag,bv=b.vlanTag;
      if(a.parent&&b.parent&&av!==''&&bv!==''&&Number.isFinite(Number(av))&&Number.isFinite(Number(bv))){var d=Number(av)-Number(bv);if(d)return d;}
      return a.record.name.localeCompare(b.record.name,undefined,{numeric:true,sensitivity:'base'});
    }
    nodes.forEach(function(n){n.children.sort(order);});
    var roots=nodes.filter(function(n){return !n.parent;}).sort(function(a,b){return Number(a.unresolved)-Number(b.unresolved)||order(a,b);});
    return {roots:roots,nodes:nodes};
  }
  function ipInventory(model) {
    var found=new Map();
    model.entries.forEach(function(e){
      if(secretKey(e.key))return;
      var matches=e.value.match(/(?:\b\d{1,3}\.){3}\d{1,3}(?:\/\d{1,2})?\b/g)||[];
      var v6matches=e.value.match(/(?:[0-9a-fA-F]{0,4}:){2,}[0-9a-fA-F:.]*(?:%[a-zA-Z0-9_.-]+)?(?:\/\d{1,3})?/g)||[];
      matches=matches.concat(v6matches.filter(ipv6));
      matches.forEach(function(value){
        if(value.includes(':')){if(!ipv6(value))return;}
        else {if(ipv4(value.split('/')[0])===null)return;if(value.includes('/')&&Number(value.split('/')[1])>32)return;}
        var key=value+'|'+e.recordId;
        if(!found.has(key))found.set(key,{id:'ip:'+key,name:value,category:'ip',recordId:e.recordId,fields:[],summary:{name:value,category:e.category,context:e.key}});
        found.get(key).fields.push(e);
      });
    });return Array.from(found.values());
  }
  // Static review: evidence from an export is not a live forwarding or security audit.
  var FINDING_CHECKS = [
    ['address-mask','Address and subnet validity','Addressing'],['host-address','Network or broadcast host addresses','Addressing'],['duplicate-ip','Duplicate interface addresses','Addressing'],['overlap','Overlapping interface subnets','Addressing'],['gateway-self','Gateway points to this device','Routing'],['gateway-subnet','Gateway outside its interface subnet','Routing'],['route-disabled','Routes using disabled interfaces','Routing'],['route-interface','Route interface references','Routing'],
    ['vlan-membership','Contradictory VLAN membership','Switching'],['native-vlan','Native VLAN excluded from trunk','Switching'],['lag-settings','Aggregation member inconsistencies','Switching'],['wire-pair','Virtual wire pair membership','Switching'],['stp-disabled','Explicit spanning-tree disablement','Switching'],['edge-guard','Explicitly disabled edge-port BPDU guard','Switching'],
    ['dhcp-range','DHCP range order and subnet','DHCP'],['dhcp-local','DHCP range includes a device address','DHCP'],['dhcp-overlap','Overlapping DHCP ranges','DHCP'],['broad-allow','Broad allow policies','Policies'],['policy-conflict','Opposing decisions with matching main selectors','Policies'],['disabled-rule','Disabled access policies','Policies'],
    ['management-cleartext','HTTP or Telnet management','Management'],['snmp-community','Community-based SNMP configuration','Management'],['inactive-settings','Retained inactive interface settings','Configuration']
  ].map(function(x){return {id:x[0],label:x[1],area:x[2]};});
  function analyzeConfiguration(model){
    var findings=[],seen=new Set(),evaluated=new Map(),cats=model.categories||{},all=model.records||[],meta=model.meta||{},partial=!!(meta.partial||/partial|delta|script|command/i.test(meta.configurationKind||''));
    var interfaces=cats.interfaces||[],routes=cats.routes||[],policies=cats.policies||[],addressRows=[],ranges=[],byId=new Map(all.map(function(r){return [r.id,r];}));
    function mark(id,r){if(!evaluated.has(id))evaluated.set(id,new Set());evaluated.get(id).add(r.id);}
    function str(v){return v===undefined||v===null?'':String(v);}
    function present(v){return !!str(v)&&! /^(?:Not specified|None|Any|Original|Not provided)$/i.test(str(v));}
    function disabled(r){return /^(Disabled|Inactive)$/i.test(r.summary.status||'');}
    function inactive(r){return disabled(r)||r.summary.mode==='Unassigned';}
    var membership=new Map(),junosInherited=false;
    (model.entries||[]).forEach(function(e){var k=e.key||'',m;
      if(meta.vendorId==='paloalto'&&(m=k.match(/virtual-router\[\d+\]\/entry\[([^\]]+)\]\/interface\[\d+\]\/member\[\d+\]$/))){var key=(e.scope||'global')+'|'+e.value;if(!membership.has(key))membership.set(key,new Set());membership.get(key).add((e.scope||'global')+'|'+decodeURIComponent(m[1]));}
      if(meta.vendorId==='juniper'){if(/apply-groups/.test(e.value))junosInherited=true;if((m=String(e.value).match(/^set (?:logical-systems (\S+) )?routing-instances (\S+) interface (\S+)$/))){var scope=m[1]?'Logical system '+m[1]:'global',key=scope+'|'+m[3];if(!membership.has(key))membership.set(key,new Set());membership.get(key).add((m[1]?scope+' / ':'')+'Routing instance '+m[2]+'|default');}}
    });
    function domain(r){var mapped=membership.get((r.scope||'global')+'|'+r.name);if(r.category==='interfaces'&&mapped&&mapped.size===1)return Array.from(mapped)[0];var s=r.summary||{};return (r.scope||'global')+'|'+(s.vrf||s.virtualRouter||field(r,['vrf','routing-instance','virtual-router'])||'default');}
    function uncertainDomain(r){var mapped=membership.get((r.scope||'global')+'|'+r.name);return r.category==='interfaces'&&(mapped&&mapped.size>1||meta.vendorId==='paloalto'&&!mapped||meta.vendorId==='juniper'&&junosInherited&&!mapped);}
    function sameDomain(a,b){return !uncertainDomain(a)&&!uncertainDomain(b)&&domain(a)===domain(b);}
    function recordInterface(r,name){var matches=interfaces.filter(function(i){return (i.scope||'global')===(r.scope||'global')&&(i.id===name||i.name===name||(i.aliases||[]).includes(name));});return matches.length===1?matches[0]:null;}
    function add(check,severity,title,detail,impact,recommendation,recs,evidence,confidence){
      recs=Array.from(new Map(recs.filter(Boolean).map(function(r){return [r.id,r];})).values());if(!recs.length)return;
      var key=check+'|'+recs.map(function(r){return r.id;}).sort().join('|')+'|'+title+'|'+evidence.join('|');if(seen.has(key))return;seen.add(key);
      findings.push({id:'finding-'+findings.length,check:check,severity:severity,area:(FINDING_CHECKS.find(function(c){return c.id===check;})||{}).area||'Configuration',title:title,detail:detail,impact:impact,recommendation:recommendation,recordIds:recs.map(function(r){return r.id;}),scope:recs[0].scope||'global',evidence:evidence,confidence:confidence||'Review required',inactive:recs.every(inactive)});
    }
    function numericIP(value){var ip=str(value).split('/')[0].split('%')[0],v4=ipv4(ip);if(v4!==null)return {n:BigInt(v4),bits:32};if(!ipv6(ip))return null;
      if(ip.includes('.')){var last=ip.slice(ip.lastIndexOf(':')+1),n=ipv4(last);ip=ip.slice(0,ip.lastIndexOf(':')+1)+(n>>>16).toString(16)+':'+(n&65535).toString(16);}
      var halves=ip.split('::'),left=halves[0]?halves[0].split(':'):[],right=halves[1]?halves[1].split(':'):[],parts=halves.length===2?left.concat(Array(8-left.length-right.length).fill('0'),right):left;
      return {n:parts.reduce(function(a,p){return (a<<16n)|BigInt(parseInt(p,16));},0n),bits:128};
    }
    function net(ip,mask){var value=numericIP(ip);if(!value)return null;var p=str(ip).includes('/')?str(ip).split('/')[1]:str(mask).replace(/^\//,'');
      if(value.bits===32&&p.includes('.'))p=prefix(p);if(p===null||p===''||!/^\d+$/.test(str(p))||Number(p)>value.bits)return null;p=Number(p);var size=1n<<BigInt(value.bits-p),start=value.n/size*size;return {n:value.n,bits:value.bits,p:p,start:start,end:start+size-1n};}
    function contains(a,b){return a&&b&&a.bits===b.bits&&b.n>=a.start&&b.n<=a.end;}
    function overlap(a,b){return a.bits===b.bits&&a.start<=b.end&&b.start<=a.end;}
    function addresses(r){var s=r.summary||{},items=(r.addresses||[]).slice();if(!items.length&&s.ip&&!/DHCP|PPPoE|dynamic/i.test(s.mode||''))items.push({ip:s.ip,mask:s.mask});return items;}
    function addressLabel(a){return a.ip+(a.mask?' / '+a.mask:'');}
    function list(v){return Array.isArray(v)?v:str(v).split(/[,;]\s*/).filter(Boolean);}
    function vlanSet(value){if(!present(value)||/all|except|none/i.test(value))return null;var out=new Set();for(var t of str(value).split(/[,\s]+/)){var m=t.match(/^(\d+)(?:-(\d+))?$/);if(!m)return null;var a=Number(m[1]),b=Number(m[2]||m[1]);if(a<1||b>4094||b<a)return null;for(var n=a;n<=b;n++)out.add(n);}return out;}
    interfaces.forEach(function(r){var s=r.summary||{},items=addresses(r);
      if(inactive(r)){if(items.length||present(s.comment)||present(s.vlan)||present(s.allowedVLANs)||present(s.mtu)){mark('inactive-settings',r);add('inactive-settings','Info','Retained interface settings','This interface retains settings while '+(disabled(r)?'administratively disabled.':'explicitly unassigned.'),'Saved settings may take effect if the interface is enabled or assigned.','Review retained settings before reusing this interface.',[r],['Interface: '+r.name,'State: '+(s.status||s.mode)],'Saved configuration');}return;}
      items.forEach(function(a){var value=numericIP(a.ip),network=net(a.ip,a.mask);if(!value)return;if(present(a.mask)||str(a.ip).includes('/'))mark('address-mask',r);if(present(a.mask)&&!network)add('address-mask','High','Invalid subnet mask or prefix','The address has a non-contiguous mask or an out-of-range prefix.','The subnet cannot be interpreted consistently.','Correct the mask or prefix in the source configuration.',[r],[addressLabel(a)],'Configured contradiction');
        if(!network)return;mark('host-address',r);
        if(network.bits===32&&network.p<31&&(network.n===network.start||network.n===network.end))add('host-address','High','Network or broadcast address assigned to an interface','This IPv4 address is a subnet boundary address for the configured prefix.','Ordinary host communication can fail with this address.','Choose a usable host address. /31 point-to-point and /32 addresses are excluded from this check.',[r],[addressLabel(a)],'Configured contradiction');
        // Link-local IPv6 may legitimately repeat on different links; multicast is not a local unicast subnet.
        if(network.bits===128&&(network.n>>118n===1018n||network.n>>120n===255n))return;
        addressRows.push({record:r,address:a,net:network});if(!uncertainDomain(r)){mark('duplicate-ip',r);mark('overlap',r);}
      });
      var u=vlanSet(s.untaggedVLANs),t=vlanSet(s.taggedVLANs);if(u){mark('vlan-membership',r);if(u.size>1)add('vlan-membership','Warning','Multiple untagged VLAN memberships','More than one untagged VLAN is assigned to this port.','Ingress VLAN selection may be ambiguous or vendor-specific.','Confirm the intended port VLAN and remove unintended untagged memberships.',[r],['Untagged VLANs: '+s.untaggedVLANs]);if(t){var both=Array.from(u).filter(function(v){return t.has(v);});if(both.length)add('vlan-membership','Warning','VLAN is both tagged and untagged','The same VLAN appears in both membership lists.','Tag handling may not match the intended design.','Review native VLAN tagging and the source commands before changing membership.',[r],['Conflicting VLANs: '+both.join(', ')]);}}
      if(/trunk/i.test(s.portMode||'')){var allowed=vlanSet(s.allowedVLANs),native=Number(s.nativeVLAN);if(allowed&&native){mark('native-vlan',r);if(!allowed.has(native))add('native-vlan','Warning','Native VLAN is outside the allowed list','The configured native VLAN does not appear in the explicit trunk allowed list.','Untagged traffic may be dropped depending on platform behavior.','Confirm whether this platform requires the native VLAN in its allowed list and check the peer configuration.',[r],['Native VLAN: '+native,'Allowed VLANs: '+s.allowedVLANs]);}}
      if(s.edgePort==='Enabled'&&s.bpduGuard==='Disabled'){mark('edge-guard',r);add('edge-guard','Warning','BPDU guard explicitly disabled on an edge port','The port is configured as an edge / PortFast port with BPDU guard disabled.','A connected bridge can affect the spanning-tree topology.','Confirm this is a host-facing port and consider BPDU guard. Do not enable it blindly on a switch uplink.',[r],['Edge port: Enabled','BPDU guard: Disabled']);}
    });
    // Group within routing domains and avoid quadratic scans across unrelated device contexts.
    var domains=new Map();addressRows.forEach(function(a){if(uncertainDomain(a.record))return;var k=domain(a.record)+'|'+a.net.bits;if(!domains.has(k))domains.set(k,[]);domains.get(k).push(a);});
    domains.forEach(function(items){
      var duplicates=new Map(),networks=new Map();items.forEach(function(a){var d=String(a.net.n),k=a.net.start+'/'+a.net.p;if(!duplicates.has(d))duplicates.set(d,[]);duplicates.get(d).push(a);if(!networks.has(k))networks.set(k,[]);networks.get(k).push(a);});
      function distinct(rows){return Array.from(new Map(rows.map(function(a){return [a.record.id,a];})).values());}
      function related(a,b){return a.record.id===b.record.id||a.record.parentId===b.record.id||b.record.parentId===a.record.id||a.record.relatedRecordId===b.record.id||b.record.relatedRecordId===a.record.id;}
      function evidence(rows){return rows.map(function(a){return a.record.name+': '+addressLabel(a.address);});}
      duplicates.forEach(function(rows){rows=distinct(rows);if(rows.length<2||rows.every(function(a){return related(rows[0],a);}))return;add('duplicate-ip','High','Duplicate configured interface address','Multiple interfaces in the same identified routing context use the same address.','This can cause address ownership or forwarding conflicts unless intentionally shared.','Verify anycast, HA, bridging and unnumbered design before assigning unique addresses.',rows.map(function(a){return a.record;}),evidence(rows));});
      var groups=Array.from(networks.values()).sort(function(a,b){return a[0].net.start<b[0].net.start?-1:a[0].net.start>b[0].net.start?1:0;});
      groups.forEach(function(rows,i){var combined=distinct(rows);if(combined.length>1&&new Set(combined.map(function(a){return String(a.net.n);})).size>1&&!combined.every(function(a){return related(combined[0],a);}))warn(combined);
        for(var j=i+1;j<groups.length&&groups[j][0].net.start<=rows[0].net.end;j++){var other=groups[j];if(overlap(rows[0].net,other[0].net)){var pair=distinct(rows.concat(other));if(!pair.every(function(a){return related(pair[0],a);}))warn(pair);}}
      });
      function warn(rows){add('overlap','Warning','Overlapping interface subnets','Multiple interfaces in the same identified routing context have overlapping subnets.','Connected-route selection and return traffic can behave unexpectedly.','Confirm this overlap is intentional; otherwise use separate subnets or routing contexts.',rows.map(function(a){return a.record;}),evidence(rows));}
    });
    function checkGateway(r,gateway,iface){var g=numericIP(gateway);if(!g||g.n===0n||disabled(r))return;
      var local=addressRows.filter(function(a){return sameDomain(a.record,r)||(iface&&a.record.id===iface.id);});mark('gateway-self',r);var self=local.find(function(a){return a.net.bits===g.bits&&a.net.n===g.n;});if(self){add('gateway-self','High','Gateway points to a local device address','The configured next hop matches an address assigned to this device.','The device may be unable to forward traffic through this next hop.','Use the adjacent router address, unless a documented specialized design requires this value.',[r,self.record],['Gateway: '+gateway,'Local interface: '+self.record.name]);return;}
      if(!iface||inactive(iface)||/tunnel|loopback|ppp|vpn/i.test((iface.summary.interfaceType||'')+' '+(iface.summary.mode||'')+' '+iface.name))return;
      var nets=addressRows.filter(function(a){return a.record.id===iface.id&&a.net.bits===g.bits&&a.net.p<a.net.bits;});if(!nets.length)return;mark('gateway-subnet',r);if(!nets.some(function(a){return contains(a.net,g);}))add('gateway-subnet','Warning','Gateway is outside the selected interface subnet','The next hop is not within any recognized subnet on the explicitly selected interface.','The next hop may be unreachable without an on-link override or recursive route.','Verify the gateway, subnet and any explicit recursive or on-link routing design.',[r,iface],['Gateway: '+gateway,'Interface: '+iface.name].concat(nets.map(function(a){return addressLabel(a.address);})));}
    interfaces.forEach(function(r){if(!inactive(r))checkGateway(r,r.summary.gateway,r);});
    routes.forEach(function(r){var s=r.summary;if(disabled(r)||!present(s.destination))return;var iface=present(s.interface)?recordInterface(r,s.interface):null;
      if(present(s.interface)&&! /^(null\d*|discard|blackhole|reject|any)$/i.test(s.interface)&&!s.sdwanZone){mark('route-interface',r);if(!iface&&!partial)add('route-interface','Warning','Route interface is not resolved','No unique interface matches this route in the imported context.','This may be a missing dependency, a special interface name, or an incomplete export.','Check the interface name and inspect the complete device configuration.',[r],['Outgoing interface: '+s.interface]);}
      if(iface){mark('route-disabled',r);if(inactive(iface))add('route-disabled','High','Route uses an inactive interface','The route references an interface that is disabled or explicitly unassigned.','This route may not provide the intended forwarding path.','Confirm whether this is a standby design; otherwise correct the route or interface state.',[r,iface],['Destination: '+s.destination,'Interface: '+iface.name,'Interface state: '+(iface.summary.status||iface.summary.mode)]);}
      checkGateway(r,s.gateway,iface);
    });
    interfaces.filter(function(r){return present(r.summary.aggregate)&&!inactive(r);}).forEach(function(r){var agg=recordInterface(r,r.summary.aggregate);if(!agg||inactive(agg))return;['mtu','portMode','nativeVLAN'].forEach(function(k){var a=r.summary[k],b=agg.summary[k];if(!present(a)||!present(b))return;mark('lag-settings',r);if(str(a).toLowerCase()!==str(b).toLowerCase())add('lag-settings','Warning','Aggregation member differs from its aggregate','An explicitly configured member setting differs from the aggregate interface.','The member may not join consistently or may handle traffic differently; inheritance is vendor-specific.','Check effective aggregate settings and remove unintended member overrides.',[r,agg],[k+': '+r.name+' = '+a,k+': '+agg.name+' = '+b]);});});
    (cats.links||[]).filter(function(r){return r.family==='virtual-wire-pair';}).forEach(function(r){mark('wire-pair',r);var members=r.members||[];if(members.length!==2||new Set(members).size!==2)add('wire-pair','High','Virtual wire pair does not have two distinct members','The pair requires two different interfaces, but the retained membership does not satisfy that requirement.','The intended Layer 2 forwarding path may be incomplete.','Assign two distinct, correct member interfaces.',[r],['Members: '+members.join(', ')],'Configured contradiction');});
    (cats.network||[]).filter(function(r){return /dhcp/i.test(r.family+' '+r.summary.kind)&&!disabled(r);}).forEach(function(r){var s=r.summary,values=str(s.ranges),matches=Array.from(values.matchAll(/(\d+\.\d+\.\d+\.\d+)\s+(?:to|-)\s+(\d+\.\d+\.\d+\.\d+)/g),function(m){return [m[1],m[2]];});if(!matches.length&&s.start&&s.end)matches=[[s.start,s.end]];
      matches.forEach(function(pair){var start=numericIP(pair[0]),end=numericIP(pair[1]);if(!start||!end)return;mark('dhcp-range',r);var evidence=['Range: '+pair[0]+' to '+pair[1]];if(start.n>end.n){add('dhcp-range','High','DHCP range starts after it ends','The first address is greater than the last address.','The pool may be rejected or provide no usable leases.','Correct the start and end addresses.',[r],evidence,'Configured contradiction');return;}
        var iface=recordInterface(r,s.interface),pool=net(s.network||s.gateway||pair[0],s.mask),subnets=iface?addressRows.filter(function(a){return a.record.id===iface.id&&a.net.bits===32;}):[];
        if(pool&&(!contains(pool,start)||!contains(pool,end)))add('dhcp-range','High','DHCP range crosses its configured subnet','One or both pool endpoints fall outside the configured subnet.','Clients may receive unusable addressing.','Align the range, mask and gateway with the intended subnet.',[r],evidence.concat(['Network / gateway: '+(s.network||s.gateway||pair[0]),'Mask: '+s.mask]),'Configured contradiction');
        if(subnets.length&&!subnets.some(function(a){return contains(a.net,start)&&contains(a.net,end);}))add('dhcp-range','Warning','DHCP range differs from its interface subnet','The range does not fit any recognized subnet on the bound interface.','Leases may not reach the configured gateway.','Check interface binding, relay design and pool addressing.',[r,iface],evidence);
        mark('dhcp-local',r);var locals=addressRows.filter(function(a){return a.net.bits===32&&(sameDomain(a.record,r)||iface&&iface.id===a.record.id)&&a.net.n>=start.n&&a.net.n<=end.n;});if(locals.length)add('dhcp-local','Warning','DHCP range includes a device interface address','An address assigned to this device is inside the configured pool range.','A duplicate lease is possible unless reservations, exclusions or automatic platform protection prevent it.','Verify effective exclusions and reserve infrastructure addresses outside the dynamic pool.',[r].concat(locals.map(function(a){return a.record;})),evidence.concat(locals.map(function(a){return a.record.name+': '+a.address.ip;})));
        ranges.push({record:r,start:start.n,end:end.n,iface:s.interface||''});mark('dhcp-overlap',r);
      });
    });
    for(var x=0;x<ranges.length;x++)for(var y=x+1;y<ranges.length;y++){var a=ranges[x],b=ranges[y];if(!sameDomain(a.record,b.record)||a.iface&&b.iface&&a.iface!==b.iface||a.start>b.end||b.start>a.end)continue;add('dhcp-overlap','Warning','Overlapping DHCP address ranges','Two configured ranges overlap in the same identified context.','They can issue duplicate addresses unless coordinated or explicitly excluded.','Review pool bindings, failover coordination and exclusions.',[a.record,b.record],['Pool: '+a.record.name,'Pool: '+b.record.name]);}
    var policyGroups=new Map();policies.forEach(function(r){var s=r.summary;if(disabled(r)){mark('disabled-rule',r);add('disabled-rule','Info','Disabled access rule','This rule is retained but administratively disabled.','It does not provide the configured allow or deny action while disabled.','Confirm this is intentional before relying on the rule.',[r],['Rule: '+r.name],'Saved configuration');return;}
      mark('broad-allow',r);if(s.action==='Allow'&&['source','destination','service'].every(function(k){return /^(any|all|ip)$/i.test(s[k]||'');}))add('broad-allow','Warning','Broad allow rule','The main source, destination and service selectors are all unrestricted.','This can permit more traffic than intended; zones, applications, users and other conditions still apply.','Review the full match criteria and narrow access to the required traffic.',[r],['Source: '+s.source,'Destination: '+s.destination,'Service: '+s.service]);
      if(!['source','destination','service','action'].every(function(k){return present(s[k])||/^(any|all)$/i.test(s[k]||'');}))return;
      var keys=['policyType','rulebase','ipVersion','sourceZone','destinationZone','source','destination','service','application','schedule','user'],key=domain(r)+'|'+JSON.stringify(keys.map(function(k){return s[k]||'';}));if(!policyGroups.has(key))policyGroups.set(key,[]);policyGroups.get(key).push(r);mark('policy-conflict',r);
    });
    policyGroups.forEach(function(items){var actions=new Set(items.map(function(r){return r.summary.action==='Allow'?'Allow':/Deny|Discard|Reject/.test(r.summary.action)?'Deny':'Other';}));if(actions.has('Allow')&&actions.has('Deny'))add('policy-conflict','Warning','Opposing actions share the same main selectors','These policies match on the recognized traffic selectors but have different actions.','Rule ordering or additional conditions may make one decision take precedence. This is not a proven shadowing result.','Compare full source criteria, rule order, schedules and application conditions to confirm intent.',items,items.map(function(r){return r.name+': '+r.summary.action;}));});
    // Explicit settings only: absence is never interpreted as disabled security.
    all.forEach(function(r){var signals={},s=r.summary||{};
      function signal(type,enabled,label){signals[type]={enabled:enabled,label:label};}
      (r.fields||[]).forEach(function(e){var v=str(e.value).trim(),command=/^(line\[|junos\/statement)/.test(e.key),base=str(e.base),k=str(e.key),on=/^(enable|enabled|on|yes|true|1)$/i.test(v),off=/^(disable|disabled|off|no|false|0)$/i.test(v);
        if(command&&(/^(?:no )?telnet-server(?:\s|$)/i.test(v)))signal('telnet',!/^no /.test(v),'Telnet server setting');
        if(command&&(/^(?:no )?ip http server$/i.test(v)||/^(?:no )?web-management plaintext$/i.test(v)))signal('http',!/^no /.test(v),'Plaintext HTTP management setting');
        if(command&&(/^transport input\s+/i.test(v)))signal('telnet',/\b(telnet|all)\b/i.test(v),'VTY input protocols');
        if(command&&(/^no spanning-tree(?:\s|$)/i.test(v)&&! /bpdu|portfast|edge|guard|filter/i.test(v)))signal('stp',true,'Explicit spanning-tree disable command');
        if(command&&(/^spanning-tree(?:\s+\d+(?:-\d+)?)?$/i.test(v)))signal('stp',false,'Spanning-tree enable command');
        if(command&&(/^snmp-server community\s+/i.test(v)||/^set snmp community\s+/i.test(v)))signal('community',true,'SNMP community configured (value omitted)');
        if(command&&(/^set system services telnet(?:\s|$)/i.test(v)))signal('telnet',true,'Junos Telnet service');
        if(command&&(/^set system services web-management http(?:\s|$)/i.test(v)))signal('http',true,'Junos HTTP management');
        if(/^(allowaccess|ip6-allowaccess)$/i.test(base)){signal(base==='ip6-allowaccess'?'telnet6':'telnet',/\btelnet\b/i.test(v),'Interface '+(base==='ip6-allowaccess'?'IPv6':'IPv4')+' management access');signal(base==='ip6-allowaccess'?'http6':'http',/\bhttp\b/i.test(v),'Interface '+(base==='ip6-allowaccess'?'IPv6':'IPv4')+' management access');}
        if(/(?:^|[\/_-])(?:http|telnet)(?:\[\d+\])?$/i.test(k)&&/management|mgmt|service|ApplianceAccess|LocalServiceACL/i.test(k)&& (on||off)){signal(/telnet/i.test(k)?'telnet':'http',on,'Explicit management protocol setting');}
        if(/^(?:iface_?(?:https?|telnet)|allowHttpMgmt)(?:_\d+)?$/i.test(k)&&! /https/i.test(k)&&(on||off))signal(/telnet/i.test(k)?'telnet':'http',on,'Explicit management protocol setting');
        if(/community/i.test(k)&&v&&/snmp/i.test(k+' '+r.family))signal('community',true,'SNMP community configured (value omitted)');
      });
      ['telnet','http','telnet6','http6'].forEach(function(type){if(!signals[type])return;mark('management-cleartext',r);if(signals[type].enabled&&!inactive(r))add('management-cleartext','Warning',/^telnet/.test(type)?'Telnet management is configured':'HTTP management is configured','An explicit management setting permits an unencrypted protocol.','Credentials or management traffic may be exposed on paths where this service is reachable.','Use SSH or HTTPS and restrict management access to trusted networks. Confirm service activation and reachability.',[r],[signals[type].label+': '+type.replace('6','').toUpperCase()]);});
      if(signals.community){mark('snmp-community',r);add('snmp-community','Warning','Community-based SNMP settings retained','The export contains SNMP community configuration. This alone does not prove the service is enabled.','SNMPv1/v2c do not provide SNMPv3 authentication and privacy protections.','Prefer SNMPv3 with authentication and privacy; restrict polling sources and remove unused communities.',[r],[signals.community.label]);}
      if(signals.stp){mark('stp-disabled',r);if(signals.stp.enabled)add('stp-disabled','Warning','Spanning tree explicitly disabled','Spanning tree is disabled for at least one configured scope or port.','A redundant Layer 2 path could form a loop if another protection mechanism does not cover it.','Verify the Layer 2 topology and alternative loop protection before enabling or disabling spanning tree.',[r],[signals.stp.label]);}
    });
    var rank={High:0,Warning:1,Info:2};findings.sort(function(a,b){return rank[a.severity]-rank[b.severity]||a.area.localeCompare(b.area)||a.title.localeCompare(b.title);});
    return {findings:findings,checks:FINDING_CHECKS.map(function(c){return Object.assign({},c,{recordIds:Array.from(evaluated.get(c.id)||[]),evaluated:(evaluated.get(c.id)||new Set()).size,status:evaluated.has(c.id)?'Evaluated where inputs were available':'No assessable inputs'});}),partial:partial,limitations:['Static checks use recognized configuration and explicit retained settings across supported formats. Unknown commands and omitted defaults are not certified as correct.','Cross-interface subnet checks are skipped when routing-context membership cannot be established, such as missing virtual-router membership or inherited routing instances.','HA / anycast, recursive routes, coordinated DHCP, inherited settings and vendor defaults may explain review findings.']};
  }
  return {VERSION:VERSION,analyzeConfiguration:analyzeConfiguration,FINDING_CHECKS:FINDING_CHECKS,CATEGORIES:CATEGORIES,parse:parse,registerImporters:registerImporters,field:field,hasField:hasField,bool:bool,action:action,canon:canon,
    secretKey:secretKey,redactValue:redactValue,exportJSON:exportJSON,readable:readable,payload:payload,csv:csv,csvCell:csvCell,
    inventoryCSV:inventoryCSV,escapeHTML:escapeHTML,report:report,compare:compare,compareRecords:compareRecords,resolve:resolve,ipInventory:ipInventory,
    ipv4:ipv4,ipv6:ipv6,prefix:prefix,subnet:subnet,category:category,splitKey:splitKey,interfaceHierarchy:interfaceHierarchy};
});

