gdjs.Untitled_32scene11Code = {};
gdjs.Untitled_32scene11Code.localVariables = [];
gdjs.Untitled_32scene11Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene11Code.GDakrlqnfObjects1= [];
gdjs.Untitled_32scene11Code.GDakrlqnfObjects2= [];


gdjs.Untitled_32scene11Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("akrlqnf"), gdjs.Untitled_32scene11Code.GDakrlqnfObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene11Code.GDakrlqnfObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene11Code.GDakrlqnfObjects1[i].play();
}
}
}

}


};

gdjs.Untitled_32scene11Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene11Code.GDakrlqnfObjects1.length = 0;
gdjs.Untitled_32scene11Code.GDakrlqnfObjects2.length = 0;

gdjs.Untitled_32scene11Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene11Code.GDakrlqnfObjects1.length = 0;
gdjs.Untitled_32scene11Code.GDakrlqnfObjects2.length = 0;


return;

}

gdjs['Untitled_32scene11Code'] = gdjs.Untitled_32scene11Code;
